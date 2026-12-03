/**
 * Sistem Digitalisasi Desa Cimanggu I - Modul High-Performance Native C++
 * APBDes & RKKD (ADD, DD, BHPRD, BANKEU, BANPROV) Precision Consolidation Engine
 * Aritmetika Integer 64-bit (Bebas Floating-Point Error) + FNV-1a Audit Digest
 */

#include <iostream>
#include <vector>
#include <string>
#include <sstream>
#include <iomanip>
#include <cstdint>
#include <algorithm>
#include <cctype>
#include <map>

static std::string escapeJson(const std::string& s) {
    std::string out;
    out.reserve(s.size());
    for (unsigned char c : s) {
        if (c == '"' || c == '\\') {
            out.push_back('\\');
            out.push_back(static_cast<char>(c));
        } else if (c >= 0x20) {
            out.push_back(static_cast<char>(c));
        }
    }
    return out;
}

static long long extractInt64(const std::string& json, const std::string& key, long long defVal = 0) {
    std::string search = "\"" + key + "\":";
    size_t pos = json.find(search);
    if (pos == std::string::npos) return defVal;
    pos += search.length();
    while (pos < json.length() && (json[pos] == ' ' || json[pos] == '\t')) pos++;
    std::string numStr;
    while (pos < json.length() && (std::isdigit(static_cast<unsigned char>(json[pos])) || json[pos] == '-')) {
        numStr.push_back(json[pos]);
        pos++;
    }
    if (numStr.empty() || numStr == "-") return defVal;
    try {
        return std::stoll(numStr);
    } catch (...) {
        return defVal;
    }
}

static std::string extractString(const std::string& json, const std::string& key) {
    std::string search = "\"" + key + "\":";
    size_t pos = json.find(search);
    if (pos == std::string::npos) return "";
    pos += search.length();
    while (pos < json.length() && (json[pos] == ' ' || json[pos] == '\t')) pos++;
    if (pos < json.length() && json[pos] == '"') {
        pos++;
        size_t end = json.find('"', pos);
        if (end != std::string::npos) return json.substr(pos, end - pos);
    }
    return "";
}

struct LineAmount {
    std::string sumber;
    long long amount;
};

static std::vector<LineAmount> extractLines(const std::string& json, const std::string& arrayKey) {
    std::vector<LineAmount> lines;
    size_t kPos = json.find("\"" + arrayKey + "\"");
    if (kPos == std::string::npos) return lines;
    size_t arrStart = json.find('[', kPos);
    size_t arrEnd = json.find(']', arrStart);
    if (arrStart == std::string::npos || arrEnd == std::string::npos) return lines;

    std::string arr = json.substr(arrStart + 1, arrEnd - arrStart - 1);
    size_t cur = 0;
    while (cur < arr.length()) {
        size_t oStart = arr.find('{', cur);
        if (oStart == std::string::npos) break;
        size_t oEnd = arr.find('}', oStart);
        if (oEnd == std::string::npos) break;
        std::string obj = arr.substr(oStart, oEnd - oStart + 1);
        LineAmount la;
        la.sumber = extractString(obj, "sumber");
        if (la.sumber.empty()) la.sumber = "DLL";
        la.amount = std::max(0LL, extractInt64(obj, "amount", 0));
        lines.push_back(la);
        cur = oEnd + 1;
    }
    return lines;
}

static std::string computeDigest(const std::string& payload) {
    const uint64_t FNV_OFFSET = 14695981039346656037ULL;
    const uint64_t FNV_PRIME = 1099511628211ULL;
    uint64_t h1 = FNV_OFFSET;
    uint64_t h2 = FNV_OFFSET ^ 0x9e3779b97f4a7c15ULL;
    for (unsigned char c : payload) {
        h1 ^= c;
        h1 *= FNV_PRIME;
        h2 = (h2 * FNV_PRIME) ^ (static_cast<uint64_t>(c) + 0x517cc1b727220a95ULL);
    }
    std::ostringstream oss;
    oss << std::hex << std::uppercase << std::setfill('0') << std::setw(16) << h1 << std::setw(16) << h2;
    return oss.str();
}

int main(int argc, char* argv[]) {
    std::string inputJson;
    if (argc > 1) {
        inputJson = argv[1];
    } else {
        std::ostringstream ss;
        ss << std::cin.rdbuf();
        inputJson = ss.str();
    }
    if (inputJson.empty()) return 1;

    std::vector<LineAmount> pendapatan = extractLines(inputJson, "pendapatan");
    std::vector<LineAmount> belanja = extractLines(inputJson, "belanja");
    long long penerimaanPembiayaan = std::max(0LL, extractInt64(inputJson, "penerimaanPembiayaan", 0));
    long long pengeluaranPembiayaan = std::max(0LL, extractInt64(inputJson, "pengeluaranPembiayaan", 0));

    long long totalPendapatan = 0;
    std::map<std::string, long long> penBySource;
    for (const auto& p : pendapatan) {
        totalPendapatan += p.amount;
        penBySource[p.sumber] += p.amount;
    }

    long long totalBelanja = 0;
    std::map<std::string, long long> belBySource;
    for (const auto& b : belanja) {
        totalBelanja += b.amount;
        belBySource[b.sumber] += b.amount;
    }

    long long surplusDefisit = totalPendapatan - totalBelanja;
    long long netPembiayaan = penerimaanPembiayaan - pengeluaranPembiayaan;
    long long silpa = surplusDefisit + netPembiayaan;

    std::string balanceStatus = (silpa == 0) ? "BALANCED" : (silpa > 0 ? "SURPLUS" : "DEFISIT");

    std::ostringstream signSeed;
    signSeed << totalPendapatan << "|" << totalBelanja << "|" << netPembiayaan << "|" << silpa;
    std::string digest = computeDigest(signSeed.str());

    std::cout << "{"
              << "\"totalPendapatan\":" << totalPendapatan << ","
              << "\"totalBelanja\":" << totalBelanja << ","
              << "\"surplusDefisit\":" << surplusDefisit << ","
              << "\"netPembiayaan\":" << netPembiayaan << ","
              << "\"silpa\":" << silpa << ","
              << "\"balanceStatus\":\"" << balanceStatus << "\","
              << "\"overBudgetSources\":[";

    bool first = true;
    for (const auto& kv : belBySource) {
        if (kv.first.find(',') != std::string::npos) continue;
        long long pagu = penBySource[kv.first];
        if (pagu > 0 && kv.second > pagu) {
            if (!first) std::cout << ",";
            first = false;
            std::cout << "{\"sumber\":\"" << escapeJson(kv.first) << "\",\"pagu\":" << pagu << ",\"belanja\":" << kv.second << "}";
        }
    }
    std::cout << "],\"integrityHash\":\"" << digest << "\"}" << std::endl;
    return 0;
}

