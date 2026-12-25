/**
 * Sun Qingying Fund Management - Account 1 & Account 2 Dashboard Logic (Light Minimalist Theme)
 */

// Embed fallback data matching JSON files exactly to ensure offline / file:// preview works flawlessly
const fallbackData = {
  accounts: {
      "client": "sun",
      "currency": "TWD",
      "accounts": [
          {
              "account_id": "2318",
              "policy_number": "000038039672318",
              "name": "帳戶1",
              "initial_amount": 2000000,
              "current_balance": 1762053,
              "total_deductions": 28322,
              "total_dividends": 85790,
              "valuation_date": "2026-12-24",
              "basic_sum_insured": 2800000,
              "life_death_benefit": 2714210,
              "start_date": "2026-05-22",
              "status": "active",
              "holdings": [
                  {
                      "target_code": "BGTPB022",
                      "target_name": "大都會(原柏瑞)多重資產特別收益基金-B類型 - (配現金)",
                      "units": 233463.892778,
                      "avg_price": 6.7806,
                      "avg_dividend_cost": 6.4706,
                      "latest_price": 6.2076,
                      "price_date": "2026-12-22",
                      "cost_amount": 1583025,
                      "current_valuation": 1449250,
                      "return_rate": -8.4506,
                      "dividend_return_rate": -4.0645
                  },
                  {
                      "target_code": "TCTPL003",
                      "target_name": "台灣股市50精選( 3 )",
                      "units": 2835.449785,
                      "avg_price": 62.5155,
                      "avg_dividend_cost": 62.5155,
                      "latest_price": 50.2077,
                      "price_date": "2026-12-23",
                      "cost_amount": 177260,
                      "current_valuation": 142361,
                      "return_rate": -19.6876,
                      "dividend_return_rate": -19.6876
                  },
                  {
                      "target_code": "BGTCB002",
                      "target_name": "中國信託科技趨勢多重資產基金-臺幣B - (配現金)",
                      "units": 15428.423964,
                      "avg_price": 12.4001,
                      "avg_dividend_cost": 11.9504,
                      "latest_price": 11.0473,
                      "price_date": "2026-12-22",
                      "cost_amount": 191314,
                      "current_valuation": 170442,
                      "return_rate": -10.9096,
                      "dividend_return_rate": -7.5571
                  }
              ]
          },
          {
              "account_id": "9318",
              "policy_number": "000038258569318",
              "name": "帳戶2",
              "initial_amount": 1000000,
              "current_balance": 923402,
              "total_deductions": 12553,
              "total_dividends": 29864,
              "valuation_date": "2026-12-24",
              "basic_sum_insured": 1400000,
              "life_death_benefit": 1370136,
              "start_date": "2026-06-30",
              "status": "active",
              "holdings": [
                  {
                      "target_code": "BGTPB022",
                      "target_name": "大都會(原柏瑞)多重資產特別收益基金-B類型 - (配現金)",
                      "units": 148753.465721,
                      "avg_price": 6.6399,
                      "avg_dividend_cost": 6.4383,
                      "latest_price": 6.2076,
                      "price_date": "2026-12-22",
                      "cost_amount": 987708,
                      "current_valuation": 923402,
                      "return_rate": -6.5106,
                      "dividend_return_rate": -3.5832
                  }
              ]
          },
          {
              "account_id": "6318",
              "policy_number": "000038480696318",
              "name": "帳戶3",
              "initial_amount": 500000,
              "current_balance": 468568,
              "total_deductions": 5525,
              "total_dividends": 8680,
              "valuation_date": "2026-12-24",
              "basic_sum_insured": 700000,
              "life_death_benefit": 691320,
              "start_date": "2026-08-10",
              "status": "active",
              "holdings": [
                  {
                      "target_code": "BGTPI025",
                      "target_name": "東方匯理實質收息多重資產證券投資信託基金-AD 月配型(新臺幣) - (配現金)",
                      "units": 50007.258432,
                      "avg_price": 9.8900,
                      "avg_dividend_cost": 9.7172,
                      "latest_price": 9.3700,
                      "price_date": "2026-12-22",
                      "cost_amount": 494572,
                      "current_valuation": 468568,
                      "return_rate": -5.2578,
                      "dividend_return_rate": -3.5730
                  }
              ]
          }
      ],
      "total_initial_amount": 3500000,
      "total_current_valuation": 3154023,
      "total_deductions": 46400,
      "total_dividends": 124334,
      "total_life_death_benefit": 4775666,
      "last_updated": "2026-12-26T00:05:00+08:00"
  },
  transactions: [
    { id: "DIV-2318-20261214-01", date: "2026-12-14", account_id: "2318", type: "配息", target_name: "BGTCB002中信科技趨勢多重資產-臺幣B - (配現金)", units: "15,428.42", price: "0.11", total_amount: 1697 },
    { id: "DIV-2318-20261130-01", date: "2026-11-30", account_id: "2318", type: "配息", target_name: "BGTPB022大都會(原柏瑞)多重資產特別收益基金-B類型 - (配現金)", units: "233,463.89", price: "0.05", total_amount: 11673 },
    { id: "DIV-9318-20261130-01", date: "2026-11-30", account_id: "9318", type: "配息", target_name: "BGTPB022大都會(原柏瑞)多重資產特別收益基金-B類型 - (配現金)", units: "149,076.10", price: "0.05", total_amount: 7454 },
    { id: "FEE-6318-20261211-01", date: "2026-12-11", account_id: "6318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-6318-20261211-02", date: "2026-12-11", account_id: "6318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 959 },
    { id: "FEE-6318-20261211-03", date: "2026-12-11", account_id: "6318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 25 },
    { id: "FEE-9318-20261201-01", date: "2026-12-01", account_id: "9318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-9318-20261201-02", date: "2026-12-01", account_id: "9318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 1868 },
    { id: "FEE-9318-20261201-03", date: "2026-12-01", account_id: "9318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 53 },
    { id: "FEE-2318-20261124-01", date: "2026-11-24", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20261124-02", date: "2026-11-24", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3520 },
    { id: "FEE-2318-20261124-03", date: "2026-11-24", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 115 },
    { id: "DIV-6318-20261116-01", date: "2026-11-16", account_id: "6318", type: "配息", target_name: "BGTPI025東方匯理實質收息多重資產-AD", units: "50,120.53", price: "0.0576", total_amount: 2887 },
    { id: "DIV-2318-20261113-01", date: "2026-11-13", account_id: "2318", type: "配息", target_name: "BGTCB002中信科技趨勢多重資產-臺幣B - (配現金)", units: "15,428.42", price: "0.11", total_amount: 1697 },
    { id: "FEE-6318-20261111-01", date: "2026-11-11", account_id: "6318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-6318-20261111-02", date: "2026-11-11", account_id: "6318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 983 },
    { id: "FEE-6318-20261111-03", date: "2026-11-11", account_id: "6318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 24 },
    { id: "FEE-9318-20261102-01", date: "2026-11-02", account_id: "9318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-9318-20261102-02", date: "2026-11-02", account_id: "9318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 1904 },
    { id: "FEE-9318-20261102-03", date: "2026-11-02", account_id: "9318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 51 },
    { id: "DIV-2318-20261030-01", date: "2026-10-30", account_id: "2318", type: "配息", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", units: "233,463.89", price: "0.05", total_amount: 11673 },
    { id: "DIV-9318-20261030-01", date: "2026-10-30", account_id: "9318", type: "配息", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", units: "149,076.10", price: "0.05", total_amount: 7454 },
    { id: "FEE-2318-20261027-01", date: "2026-10-27", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20261027-02", date: "2026-10-27", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3728 },
    { id: "FEE-2318-20261027-03", date: "2026-10-27", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 104 },
    { id: "DIV-6318-20261015-01", date: "2026-10-15", account_id: "6318", type: "配息", target_name: "BGTPI025東方匯理實質收息多重資產-AD", units: "50,233.72", price: "0.0576", total_amount: 2893 },
    { id: "DIV-2318-20261014-01", date: "2026-10-14", account_id: "2318", type: "配息", target_name: "BGTCB002中信科技趨勢多重資產-臺幣B - (配現金)", units: "15,428.42", price: "0.11", total_amount: 1697 },
    { id: "FEE-6318-20261013-01", date: "2026-10-13", account_id: "6318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-6318-20261013-02", date: "2026-10-13", account_id: "6318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 969 },
    { id: "FEE-6318-20261013-03", date: "2026-10-13", account_id: "6318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 25 },
    { id: "FEE-9318-20261001-01", date: "2026-10-01", account_id: "9318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-9318-20261001-02", date: "2026-10-01", account_id: "9318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 1901 },
    { id: "FEE-9318-20261001-03", date: "2026-10-01", account_id: "9318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 52 },
    { id: "DIV-2318-20260930-01", date: "2026-09-30", account_id: "2318", type: "配息", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", units: "233,463.89", price: "0.05", total_amount: 11673 },
    { id: "DIV-9318-20260930-01", date: "2026-09-30", account_id: "9318", type: "配息", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", units: "149,398.61", price: "0.05", total_amount: 7470 },
    { id: "FEE-2318-20260923-01", date: "2026-09-23", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20260923-02", date: "2026-09-23", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3825 },
    { id: "FEE-2318-20260923-03", date: "2026-09-23", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 100 },
    { id: "DIV-6318-20260915-01", date: "2026-09-15", account_id: "6318", type: "配息", target_name: "BGTPI025東方匯理實質收息多重資產-AD", units: "50,347.44", price: "0.0576", total_amount: 2900 },
    { id: "DIV-2318-20260914-01", date: "2026-09-14", account_id: "2318", type: "配息", target_name: "BGTCB002中信科技趨勢多重資產-臺幣B - (配現金)", units: "15,428.42", price: "0.11", total_amount: 1697 },
    { id: "FEE-6318-20260911-01", date: "2026-09-11", account_id: "6318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-6318-20260911-02", date: "2026-09-11", account_id: "6318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 992 },
    { id: "FEE-6318-20260911-03", date: "2026-09-11", account_id: "6318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 24 },
    { id: "FEE-6318-20260909-01", date: "2026-09-09", account_id: "6318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-6318-20260909-02", date: "2026-09-09", account_id: "6318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 1000 },
    { id: "FEE-6318-20260909-03", date: "2026-09-09", account_id: "6318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 24 },
    { id: "TX-6318-20260904-01", date: "2026-09-04", account_id: "6318", target_name: "BGTPI025東方匯理實質收息多重資產-AD", currency: "TWD", type: "申購", units: 50347.440667, price: 9.8900, total_amount: 497936 },
    { id: "TX-2318-20260904-02", date: "2026-09-04", account_id: "2318", target_name: "TCTPL003台灣股市50精選( 3 )", currency: "TWD", type: "申購", units: 3044.95306, price: 62.5155, total_amount: 190357 },
    { id: "TX-2318-20260904-03", date: "2026-09-04", account_id: "2318", target_name: "BGTCB002中信科技趨勢多重資產-臺幣B", currency: "TWD", type: "申購", units: 15428.423964, price: 12.4001, total_amount: 191314 },
    { id: "FEE-2318-20260825-01", date: "2026-08-25", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20260825-02", date: "2026-08-25", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3881 },
    { id: "FEE-2318-20260825-03", date: "2026-08-25", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 99 },
    { id: "FEE-9318-20260820-01", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-9318-20260820-02", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 2000 },
    { id: "FEE-9318-20260820-03", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 47 },
    { id: "FEE-9318-20260820-04", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-9318-20260820-05", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 1996 },
    { id: "FEE-9318-20260820-06", date: "2026-08-20", account_id: "9318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 48 },
    { id: "TX-9318-20260817-01", date: "2026-08-17", account_id: "9318", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", currency: "TWD", type: "申購", units: 150690.823657, price: 6.6399, total_amount: 1000572 },
    { id: "DIV-2318-20260731-01", date: "2026-07-31", account_id: "2318", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", type: "配息", payment_method: "銀行轉帳", units: 293221.345622, price: 0.05, total_amount: 14661 },
    { id: "FEE-2318-20260723-01", date: "2026-07-23", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20260723-02", date: "2026-07-23", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3974 },
    { id: "FEE-2318-20260723-03", date: "2026-07-23", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 95 },
    { id: "FEE-2318-20260702-01", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20260702-02", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 3991 },
    { id: "FEE-2318-20260702-03", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 95 },
    { id: "FEE-2318-20260702-04", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "保單管理費/行政管理費", units: "-", price: "-", total_amount: 100 },
    { id: "FEE-2318-20260702-05", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "標的維護費/帳戶管理費", units: "-", price: "-", total_amount: 4000 },
    { id: "FEE-2318-20260702-06", date: "2026-07-02", account_id: "2318", type: "扣款", target_name: "保險成本", units: "-", price: "-", total_amount: 95 },
    { id: "DIV-2318-20260630-01", date: "2026-06-30", account_id: "2318", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", type: "配息", payment_method: "銀行轉帳", units: 293837.860957, price: 0.05, total_amount: 14692 },
    { id: "TX-2318-20260629-01", date: "2026-06-29", account_id: "2318", target_name: "BGTPB022柏瑞多重資產特別收益基金-B類型 - (配現金)", currency: "TWD", type: "申購", units: 295073.887267, price: 6.7806, total_amount: 2000778 }
  ],
  fundDetails: {
    fund_code: "BGTPB022",
    fund_name: "柏瑞多重資產特別收益證券投資信託基金 - B類型 - (配現金)",
    subscription_price: 6.7806,
    nav_30_days: [
      { date: "2026/09/04", nav: 6.5254, change: 0.0109 },
      { date: "2026/09/03", nav: 6.5383, change: 0.0120 },
      { date: "2026/08/31", nav: 6.6480, change: 0.0184 },
      { date: "2026/08/25", nav: 6.6267, change: 0.0092 },
      { date: "2026/08/25", nav: 6.7920, change: 0.0070 },
      { date: "2026/08/24", nav: 6.7850, change: 0.0070 },
      { date: "2026/08/21", nav: 6.7780, change: 0.0060 },
      { date: "2026/08/20", nav: 6.7720, change: 0.0070 },
      { date: "2026/08/19", nav: 6.7650, change: 0.0060 },
      { date: "2026/08/18", nav: 6.7590, change: 0.0070 },
      { date: "2026/08/17", nav: 6.7520, change: 0.0070 },
      { date: "2026/08/14", nav: 6.7450, change: 0.0065 },
      { date: "2026/08/13", nav: 6.7385, change: 0.0065 },
      { date: "2026/08/12", nav: 6.7320, change: 0.0040 },
      { date: "2026/08/11", nav: 6.7280, change: 0.0065 },
      { date: "2026/08/10", nav: 6.7215, change: 0.0100 },
      { date: "2026/08/07", nav: 6.7115, change: -0.0015 },
      { date: "2026/08/06", nav: 6.7130, change: 0.0002 },
      { date: "2026/08/05", nav: 6.7128, change: 0.0046 },
      { date: "2026/08/04", nav: 6.7082, change: 0.0139 },
      { date: "2026/08/01", nav: 6.6943, change: -0.0272 },
      { date: "2026/07/31", nav: 6.7215, change: 0.0035 },
      { date: "2026/07/30", nav: 6.7180, change: 0.0090 },
      { date: "2026/07/29", nav: 6.7090, change: -0.0220 },
      { date: "2026/07/28", nav: 6.7310, change: 0.0060 },
      { date: "2026/07/25", nav: 6.7250, change: 0.0040 },
      { date: "2026/07/24", nav: 6.7210, change: -0.0095 },
      { date: "2026/07/23", nav: 6.7305, change: -0.0275 },
      { date: "2026/07/22", nav: 6.7580, change: -0.0042 },
      { date: "2026/07/21", nav: 6.7622, change: 0.0032 },
      { date: "2026/07/18", nav: 6.7590, change: 0.0080 },
      { date: "2026/07/17", nav: 6.7510, change: 0.0030 },
      { date: "2026/07/16", nav: 6.7480, change: -0.0170 },
      { date: "2026/07/15", nav: 6.7650, change: -0.0060 },
      { date: "2026/07/14", nav: 6.7710, change: 0.0020 },
      { date: "2026/07/11", nav: 6.7690, change: -0.0060 },
      { date: "2026/07/10", nav: 6.7750, change: -0.0030 },
      { date: "2026/07/09", nav: 6.7780, change: -0.0026 }
    ],
    yearly_nav_summary: [
      { year: "2024", nav_range: "6.75 - 7.15 元", dividend_note: "月配 NT$ 0.05 / 單位", description: "全球債市受降息預期影響，淨值於 6.75~7.15 區間震盪" },
      { year: "2025", nav_range: "6.65 - 6.95 元", dividend_note: "月配 NT$ 0.05 / 單位", description: "利息持續穩定發放，除息後淨值保持相對穩定" },
      { year: "2026 (至今)", nav_range: "6.67 - 6.79 元", dividend_note: "月配 NT$ 0.05 / 單位", description: "截至 8 月最新報價 6.7385 元 (2026/08/13)，申購價為 6.7806 元 (2026/06/29)" }
    ],
    top_holdings: [
      { rank: 1, name: "柏瑞環球重點股票基金 Y (PineBridge Global Focus Equity Y)", type: "股票型基金", country: "愛爾蘭", weight: "9.23%" },
      { rank: 2, name: "花旗集團 Citigroup (C 0 / C 6.45)", type: "金融特別股/債", country: "美國", weight: "3.26%" },
      { rank: 3, name: "美國銀行 Bank of America (BAC 6.45 K*)", type: "金融特別股/債", country: "美國", weight: "3.21%" },
      { rank: 4, name: "瑞銀集團 UBS 7 3/4 PERP", type: "金融永續債", country: "瑞士", weight: "2.41%" },
      { rank: 5, name: "荷蘭國際集團 ING Group (INTNED 8 PERP)", type: "金融永續債", country: "荷蘭", weight: "2.36%" },
      { rank: 6, name: "加拿大帝國商業銀行 CIBC (CM 7 10/28/2085)", type: "金融長天期債", country: "加拿大", weight: "2.24%" },
      { rank: 7, name: "南方電力 Southern Co (SO 6.5)", type: "公用事業特別債", country: "美國", weight: "2.00%" },
      { rank: 8, name: "福特汽車公司 Ford Motor Co (F 6.5)", type: "企業債券", country: "美國", weight: "1.89%" },
      { rank: 9, name: "聯合能源 Xcel Energy (XEL 6.25)", type: "公用事業特別債", country: "美國", weight: "1.73%" },
      { rank: 10, name: "柱石電力 Dominion Energy (D 7 06/01/54)", type: "公用事業特別債", country: "美國", weight: "1.51%" }
    ],
    regions: [
      { region: "美國 (United States)", flag: "🇺🇸", weight: "62.5%", desc: "主要配置於金融特別股、公用事業債及高收益債" },
      { region: "加拿大 (Canada)", flag: "🇨🇦", weight: "10.2%", desc: "大型銀行金融債與公用事業資產" },
      { region: "歐洲 / 歐元區 (Europe)", flag: "🇪🇺", weight: "13.8%", desc: "包含英國、荷蘭、瑞士、愛爾蘭之系統性銀行永續債" },
      { region: "台灣 / 亞洲其他 (Asia)", flag: "🇹🇼", weight: "4.5%", desc: "具收益吸引力之優質固定收益與特別股" },
      { region: "現金與衍生性商品預備", flag: "💵", weight: "9.0%", desc: "保持流動性與匯率避險操作" }
    ],
    asset_allocation: [
      { category: "固定收益債券 (Bonds)", icon: "fa-shield-halved", weight: "68.5%", desc: "涵蓋美國非投資等級債、投資級永續債與企業債" },
      { category: "特別股 / 優先證券 (Preferreds)", icon: "fa-gem", weight: "24.0%", desc: "股息優先且固定，波動度低於一般普通股" },
      { category: "股票與基金受益憑證 (Equities)", icon: "fa-chart-line", weight: "4.5%", desc: "配置如柏瑞環球重點股票基金，補充長期資本增值" },
      { category: "現金及貨幣市場工具 (Cash)", icon: "fa-coins", weight: "3.0%", desc: "流動性與配息準備資金" }
    ]
  }
};

let appState = {
  accountsData: null,
  transactionsData: null,
  fundDetailsData: null,
  currentFilter: 'all',
  searchQuery: '',
  sortField: 'date',
  sortOrder: 'desc'
};

// Initialize Application
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  renderSummary();
  renderCharts();
  renderFundResearchSection();
  renderTransactionsTable();
  setupEventListeners();
  setupFundTabListeners();
});

// Load JSON data or fallback
async function loadData() {
  try {
    const [accRes, txRes, fundRes] = await Promise.all([
      fetch('data/accounts.json'),
      fetch('data/transactions.json'),
      fetch('data/fund_details.json')
    ]);
    if (accRes.ok && txRes.ok) {
      appState.accountsData = await accRes.json();
      const txRaw = await txRes.json();
      appState.transactionsData = txRaw.transactions || txRaw;
    } else {
      throw new Error('Data fetch not OK');
    }
    if (fundRes.ok) {
      appState.fundDetailsData = await fundRes.json();
    } else {
      appState.fundDetailsData = fallbackData.fundDetails;
    }
  } catch (err) {
    console.log('Using local embedded fallback data...');
    appState.accountsData = fallbackData.accounts;
    appState.transactionsData = fallbackData.transactions;
    appState.fundDetailsData = fallbackData.fundDetails;
  }
}

// Render Summary KPIs
function renderSummary() {
  const data = appState.accountsData;
  if (!data) return;

  const fmt = (num) => 'NT$ ' + num.toLocaleString();
  
  document.getElementById('totalValuation').textContent = fmt(data.total_current_valuation);
  document.getElementById('totalDividends').textContent = fmt(data.total_dividends);
  document.getElementById('totalDeductions').textContent = fmt(data.total_deductions);
  
  const netIncome = (data.total_current_valuation + data.total_dividends) - data.total_initial_amount;
  const netIncomePct = ((netIncome / data.total_initial_amount) * 100).toFixed(2);

  const netEl = document.getElementById('netIncomeVal');
  const netRateEl = document.getElementById('netIncomeRate');
  
  if (netIncome >= 0) {
    netEl.textContent = '+' + fmt(netIncome);
    netEl.className = 'metric-value text-emerald';
    netRateEl.className = 'metric-sub text-emerald';
    netRateEl.innerHTML = `<i class="fa-solid fa-arrow-trend-up"></i> +${netIncomePct}% 總含息報酬`;
  } else {
    netEl.textContent = '-' + fmt(Math.abs(netIncome));
    netEl.className = 'metric-value text-rose';
    netRateEl.className = 'metric-sub text-rose';
    netRateEl.innerHTML = `<i class="fa-solid fa-arrow-trend-down"></i> ${netIncomePct}% 總含息報酬`;
  }

  // Account Card Values
  const acc1 = data.accounts.find(a => a.account_id === '2318');
  const acc2 = data.accounts.find(a => a.account_id === '9318');
  const acc3 = data.accounts.find(a => a.account_id === '6318');

  if (acc1) {
    const acc1ValEl = document.getElementById('acc1Valuation');
    if (acc1ValEl) acc1ValEl.textContent = '$' + acc1.current_balance.toLocaleString();
    const acc1DeathEl = document.getElementById('acc1DeathBenefit');
    if (acc1DeathEl) acc1DeathEl.textContent = '$' + acc1.life_death_benefit.toLocaleString();
    const acc1FeeEl = document.getElementById('acc1Deductions');
    if (acc1FeeEl) acc1FeeEl.textContent = '-$' + acc1.total_deductions.toLocaleString() + ' TWD';
  }
  if (acc2) {
    const acc2ValEl = document.getElementById('acc2Valuation');
    if (acc2ValEl) acc2ValEl.textContent = '$' + acc2.current_balance.toLocaleString();
    const acc2FeeEl = document.getElementById('acc2Deductions');
    if (acc2FeeEl) acc2FeeEl.textContent = '-$' + acc2.total_deductions.toLocaleString() + ' TWD';
  }
  if (acc3) {
    const acc3ValEl = document.getElementById('acc3Valuation');
    if (acc3ValEl) acc3ValEl.textContent = '$' + acc3.current_balance.toLocaleString();
    const acc3DeathEl = document.getElementById('acc3DeathBenefit');
    if (acc3DeathEl) acc3DeathEl.textContent = '$' + acc3.life_death_benefit.toLocaleString();
    const acc3FeeEl = document.getElementById('acc3Deductions');
    if (acc3FeeEl) acc3FeeEl.textContent = '-$' + acc3.total_deductions.toLocaleString() + ' TWD';
    const acc3DivEl = document.getElementById('acc3Dividends');
    if (acc3DivEl) acc3DivEl.textContent = '+$' + acc3.total_dividends.toLocaleString() + ' TWD';
  }
}

// Render Chart.js Visualizations (Light Theme Palette)
function renderCharts() {
  const data = appState.accountsData;
  if (!data) return;

  const activeAccounts = data.accounts.filter(a => a.status === 'active');
  const accLabels = activeAccounts.map(a => `${a.name} (${a.account_id})`);
  const initialData = activeAccounts.map(a => a.initial_amount || 0);
  const valData = activeAccounts.map(a => a.current_balance || 0);
  const divData = activeAccounts.map(a => a.total_dividends || 0);

  // Chart 1: Triple Account Comparison (Bar)
  const ctxComparison = document.getElementById('comparisonChart').getContext('2d');
  new Chart(ctxComparison, {
    type: 'bar',
    data: {
      labels: accLabels,
      datasets: [
        {
          label: '投入本金 (TWD)',
          data: initialData,
          backgroundColor: '#3b82f6',
          borderRadius: 4
        },
        {
          label: '目前估值 (TWD)',
          data: valData,
          backgroundColor: '#d97706',
          borderRadius: 4
        },
        {
          label: '累積配息 (TWD)',
          data: divData,
          backgroundColor: '#059669',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#334155', font: { family: 'Plus Jakarta Sans', size: 12, weight: '600' } }
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: $${context.raw.toLocaleString()}`
          }
        }
      },
      scales: {
        x: { ticks: { color: '#475569', font: { weight: '600' } }, grid: { display: false } },
        y: {
          ticks: {
            color: '#475569',
            callback: (val) => '$' + (val / 10000) + '萬'
          },
          grid: { color: '#f1f5f9' }
        }
      }
    }
  });

  // Chart 2: Asset Allocation (Doughnut) - Breakdown of holdings
  const holdingsLabels = [];
  const holdingsData = [];
  const colorPalette = ['#d97706', '#059669', '#2563eb', '#7c3aed', '#0891b2', '#db2777', '#ca8a04'];

  activeAccounts.forEach(acc => {
    (acc.holdings || []).forEach(h => {
      const val = h.current_valuation || 0;
      const shortName = h.target_name.split(' - ')[0].replace(/^BGT[A-Z0-9]+/, '');
      const amtWan = (val / 10000).toFixed(1);
      holdingsLabels.push(`${acc.name} - ${shortName} (NT$ ${amtWan}萬)`);
      holdingsData.push(val);
    });
  });

  const ctxAllocation = document.getElementById('allocationChart').getContext('2d');
  new Chart(ctxAllocation, {
    type: 'doughnut',
    data: {
      labels: holdingsLabels,
      datasets: [{
        data: holdingsData,
        backgroundColor: colorPalette.slice(0, holdingsData.length),
        borderColor: '#ffffff',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#334155', padding: 10, font: { family: 'Plus Jakarta Sans', size: 10.5, weight: '600' } }
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const pct = ((context.raw / total) * 100).toFixed(1);
              return `${context.label.split(' (')[0]}: $${context.raw.toLocaleString()} (${pct}%)`;
            }
          }
        }
      },
      cutout: '62%'
    }
  });
}

// Render Transactions & Fees Table with Dynamic Sorting
function renderTransactionsTable() {
  const tbody = document.getElementById('txTableBody');
  tbody.innerHTML = '';

  let txList = [...(appState.transactionsData || [])];

  // Filter by Type Pill
  if (appState.currentFilter !== 'all') {
    txList = txList.filter(t => t.type === appState.currentFilter);
  }

  // Filter by Search Input
  if (appState.searchQuery.trim() !== '') {
    const q = appState.searchQuery.toLowerCase();
    txList = txList.filter(t => 
      (t.date && t.date.toLowerCase().includes(q)) ||
      (t.record_date && t.record_date.toLowerCase().includes(q)) ||
      (t.target_name && t.target_name.toLowerCase().includes(q)) ||
      (t.item && t.item.toLowerCase().includes(q)) ||
      (t.summary && t.summary.toLowerCase().includes(q)) ||
      (t.account_id && t.account_id.toLowerCase().includes(q)) ||
      (t.type && t.type.toLowerCase().includes(q))
    );
  }

  // Apply Sorting
  txList.sort((a, b) => {
    let res = 0;
    if (appState.sortField === 'date') {
      const dateA = a.date || a.record_date || '';
      const dateB = b.date || b.record_date || '';
      res = dateA.localeCompare(dateB);
    } else if (appState.sortField === 'item') {
      const itemA = a.target_name || a.item || a.summary || '';
      const itemB = b.target_name || b.item || b.summary || '';
      res = itemA.localeCompare(itemB, 'zh-Hant');
    } else if (appState.sortField === 'amount') {
      const amtA = a.total_amount || a.amount || 0;
      const amtB = b.total_amount || b.amount || 0;
      res = amtA - amtB;
    }
    return appState.sortOrder === 'desc' ? -res : res;
  });

  // Update UI Elements for Sorting
  updateSortUI();

  if (txList.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">尚無符合條件的交易紀錄</td></tr>`;
    return;
  }

  txList.forEach(item => {
    const tr = document.createElement('tr');
    
    let badgeClass = 'buy';
    if (item.type === '配息') badgeClass = 'dividend';
    if (item.type === '扣款') badgeClass = 'fee';

    const itemName = item.target_name || item.item || item.summary || '費用扣款';
    const unitsStr = typeof item.units === 'number' ? item.units.toLocaleString(undefined, {maximumFractionDigits: 2}) : (item.units || '-');
    const priceStr = typeof item.price === 'number' ? '$' + item.price : (item.dividend_per_unit ? '$' + item.dividend_per_unit : '-');
    const amountVal = item.total_amount || item.amount || 0;

    tr.innerHTML = `
      <td>${item.date || item.record_date || '-'}</td>
      <td><span class="account-tag" style="font-size:0.7rem; padding: 2px 8px;">帳戶 ${item.account_id === '2318' ? '1 (2318)' : '2 (' + item.account_id + ')'}</span></td>
      <td><span class="badge-tx ${badgeClass}">${item.type}</span></td>
      <td style="font-weight: 700;">${itemName}</td>
      <td style="color: var(--text-secondary);">${unitsStr}</td>
      <td style="color: var(--text-secondary);">${priceStr}</td>
      <td style="font-weight: 800; text-align: right; color: ${item.type === '配息' ? 'var(--color-emerald)' : (item.type === '扣款' ? 'var(--color-rose)' : 'var(--text-primary)')};">
        ${item.type === '配息' ? '+' : (item.type === '扣款' ? '-' : '')}$${amountVal.toLocaleString()}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Update Sort Dropdown & Table Header Indicators
function updateSortUI() {
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    const combinedVal = `${appState.sortField}-${appState.sortOrder}`;
    if (sortSelect.value !== combinedVal) {
      sortSelect.value = combinedVal;
    }
  }

  const thHeaders = document.querySelectorAll('th.sortable');
  thHeaders.forEach(th => {
    const field = th.getAttribute('data-sort');
    const icon = th.querySelector('.sort-icon');
    if (field === appState.sortField) {
      th.classList.add('active');
      if (icon) {
        icon.className = `fa-solid ${appState.sortOrder === 'desc' ? 'fa-sort-down' : 'fa-sort-up'} sort-icon`;
      }
    } else {
      th.classList.remove('active');
      if (icon) {
        icon.className = 'fa-solid fa-sort sort-icon';
      }
    }
  });
}

// Setup Event Listeners
function setupEventListeners() {
  // Search Input
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      appState.searchQuery = e.target.value;
      renderTransactionsTable();
    });
  }

  // Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.currentFilter = btn.getAttribute('data-filter');
      renderTransactionsTable();
    });
  });

  // Sort Dropdown Select
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const [field, order] = e.target.value.split('-');
      appState.sortField = field;
      appState.sortOrder = order;
      renderTransactionsTable();
    });
  }

  // Clickable Table Headers for Sorting
  const thHeaders = document.querySelectorAll('th.sortable');
  thHeaders.forEach(th => {
    th.addEventListener('click', () => {
      const field = th.getAttribute('data-sort');
      if (appState.sortField === field) {
        // Toggle order
        appState.sortOrder = appState.sortOrder === 'desc' ? 'asc' : 'desc';
      } else {
        // New field, default to desc for date/amount, asc for item
        appState.sortField = field;
        appState.sortOrder = (field === 'item') ? 'asc' : 'desc';
      }
      renderTransactionsTable();
    });
  });
}

// Render Fund Research Section & 30-Day NAV
function renderFundResearchSection() {
  const fund = appState.fundDetailsData;
  if (!fund) return;

  // 1. Render 30-Day NAV Chart
  const nav30Data = fund.nav_30_days || [];
  const labels = nav30Data.map(item => item.date.substring(5)).reverse(); // e.g. "07/09" -> "08/07"
  const navValues = nav30Data.map(item => item.nav).reverse();
  const subPrice = fund.subscription_price || 6.7806;
  const subPriceLine = labels.map(() => subPrice);

  const ctx30 = document.getElementById('nav30Chart');
  if (ctx30) {
    new Chart(ctx30.getContext('2d'), {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: '每日淨值 (TWD)',
            data: navValues,
            borderColor: '#2563eb',
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            borderWidth: 2.5,
            fill: true,
            tension: 0.25,
            pointRadius: 3,
            pointBackgroundColor: '#2563eb'
          },
          {
            label: `申購單價基準 ($${subPrice})`,
            data: subPriceLine,
            borderColor: '#d97706',
            borderWidth: 2,
            borderDash: [5, 5],
            fill: false,
            pointRadius: 0
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            labels: { color: '#334155', font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' } }
          },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.raw} TWD`
            }
          }
        },
        scales: {
          x: { ticks: { color: '#64748b', font: { size: 10 } }, grid: { display: false } },
          y: {
            ticks: { color: '#64748b' },
            grid: { color: '#f1f5f9' }
          }
        }
      }
    });
  }

  // 2. Render 30-Day Daily NAV Table
  const navTableBody = document.getElementById('nav30TableBody');
  if (navTableBody) {
    navTableBody.innerHTML = '';
    nav30Data.forEach(item => {
      const tr = document.createElement('tr');
      const diffFromSub = (item.nav - subPrice).toFixed(4);
      const diffClass = item.change > 0 ? 'text-emerald' : (item.change < 0 ? 'text-rose' : 'text-secondary');
      const diffSubClass = diffFromSub >= 0 ? 'text-emerald' : 'text-rose';
      const changeStr = item.change > 0 ? `+${item.change.toFixed(4)}` : `${item.change.toFixed(4)}`;

      tr.innerHTML = `
        <td style="font-weight:600;">${item.date}</td>
        <td style="font-weight:700;">$${item.nav.toFixed(4)}</td>
        <td class="${diffClass}" style="font-weight:600;">${changeStr}</td>
        <td class="${diffSubClass}" style="font-weight:700;">${diffFromSub >= 0 ? '+' : ''}${diffFromSub}</td>
      `;
      navTableBody.appendChild(tr);
    });
  }

  // 3. Render Top 10 Holdings Table
  const holdingsBody = document.getElementById('holdingsTableBody');
  if (holdingsBody && fund.top_holdings) {
    holdingsBody.innerHTML = '';
    fund.top_holdings.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:700; color:var(--color-indigo);">${item.rank}</td>
        <td style="font-weight:700;">${item.name}</td>
        <td><span class="badge-tx buy" style="font-size:0.72rem;">${item.type}</span></td>
        <td style="color:var(--text-secondary);">${item.country}</td>
        <td style="font-weight:800; text-align:right; color:var(--text-primary);">${item.weight}</td>
      `;
      holdingsBody.appendChild(tr);
    });
  }

  // 4. Render Region Allocation
  const regionContainer = document.getElementById('regionListContainer');
  if (regionContainer && fund.regions) {
    regionContainer.innerHTML = '';
    fund.regions.forEach(item => {
      const pct = parseFloat(item.weight);
      const div = document.createElement('div');
      div.style.padding = '10px 14px';
      div.style.background = 'var(--bg-subtle)';
      div.style.borderRadius = 'var(--radius-md)';
      div.style.border = '1px solid var(--border-color)';
      div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
          <span style="font-weight:700;">${item.flag} ${item.region}</span>
          <span style="font-weight:800; color:var(--color-indigo);">${item.weight}</span>
        </div>
        <div class="alloc-bar-bg">
          <div class="alloc-bar-fill" style="width: ${pct}%; background: var(--color-indigo);"></div>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">${item.desc}</div>
      `;
      regionContainer.appendChild(div);
    });
  }

  // 5. Render Asset Class Allocation
  const assetContainer = document.getElementById('assetClassContainer');
  if (assetContainer && fund.asset_allocation) {
    assetContainer.innerHTML = '';
    fund.asset_allocation.forEach(item => {
      const pct = parseFloat(item.weight);
      const div = document.createElement('div');
      div.style.padding = '10px 14px';
      div.style.background = 'var(--bg-subtle)';
      div.style.borderRadius = 'var(--radius-md)';
      div.style.border = '1px solid var(--border-color)';
      div.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.85rem;">
          <span style="font-weight:700;"><i class="fa-solid ${item.icon}" style="color:var(--color-gold); margin-right:6px;"></i>${item.category}</span>
          <span style="font-weight:800; color:var(--color-gold);">${item.weight}</span>
        </div>
        <div class="alloc-bar-bg">
          <div class="alloc-bar-fill" style="width: ${pct}%; background: var(--color-gold);"></div>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">${item.desc}</div>
      `;
      assetContainer.appendChild(div);
    });
  }

  // 6. Render 2024-2026 Yearly Summary Table
  const historyBody = document.getElementById('historyTableBody');
  if (historyBody && fund.yearly_nav_summary) {
    historyBody.innerHTML = '';
    fund.yearly_nav_summary.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="font-weight:800; color:var(--color-indigo);">${item.year}</td>
        <td style="font-weight:700;">${item.nav_range}</td>
        <td><span class="badge-tx dividend" style="font-size:0.72rem;">${item.dividend_note}</span></td>
        <td style="color:var(--text-secondary); font-size:0.83rem;">${item.description}</td>
      `;
      historyBody.appendChild(tr);
    });
  }
}

// Setup Fund Section Tab Switching
function setupFundTabListeners() {
  const tabBtns = document.querySelectorAll('.fund-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.fund-tab-content').forEach(content => {
        content.classList.remove('active');
      });

      if (targetTab === 'nav30') document.getElementById('fundTabNav30').classList.add('active');
      if (targetTab === 'holdings') document.getElementById('fundTabHoldings').classList.add('active');
      if (targetTab === 'allocation') document.getElementById('fundTabAllocation').classList.add('active');
      if (targetTab === 'history') document.getElementById('fundTabHistory').classList.add('active');
    });
  });
}

