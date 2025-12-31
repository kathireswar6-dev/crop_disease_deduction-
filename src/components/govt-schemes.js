import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const styles = {
  bg: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "#3aa227ff",
    zIndex: -1
  },
  topRight: {
    position: "fixed",
    top: 28,
    right: 60,
    display: "flex",
    gap: 22,
    zIndex: 10
  },
  backBtn: {
    background: "#fff", color: "#000",
    border: "none", padding: "7px 19px",
    borderRadius: "100px", fontWeight: 600, cursor: "pointer", fontSize: "1rem",
    boxShadow: "0 1px 8px rgba(0,0,0,0.10)"
  },
  card: {
    margin: "0 auto",
    marginTop: 46,
    marginBottom: 40,
    background: "rgba(255,255,255,0.97)",
    borderRadius: 28,
    boxShadow: "0 8px 34px rgba(34,197,94,0.11)",
    maxWidth: 1000,
    width: "100vw",
    minHeight: 300,
    padding: "36px 26px",
    overflowX: "auto",
    position: "relative"
  },
  tableTitle: {
    fontSize: "1.55rem",
    fontWeight: 700,
    color: "#05953a",
    marginTop: 0,
    marginBottom: 18,
    textAlign: "center",
    letterSpacing: 1.1
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    background: "#fff",
    marginBottom: 42,
    fontSize: "1.01rem"
  },
  th: {
    background: "#eaffec",
    color: "#05953a",
    fontWeight: 700,
    border: "1.1px solid #cdeeee",
    padding: "13px 10px"
  },
  td: {
    border: "1.1px solid #eef7ea",
    padding: "12px 12px",
    verticalAlign: "top"
  },
  sn: { 
    fontWeight: 600,
    color: "#05953a",
    textAlign: "center"
  },
  schemeName: {
    fontWeight: 600,
    color: "#0a393e"
  },
  desc: {
    fontWeight: 500,
    color: "#1b2920",
    fontSize: "1.02rem",
    whiteSpace: "pre-line"
  }
};

const centralSchemes = [
  {
    name: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
    description: `Objective: Provide direct income support to small and marginal farmers.
Benefit: ₹6,000 annually, disbursed in three equal installments.
Eligibility: Farmers with up to 2 hectares of cultivable land.
How to Apply: Register online via PM-KISAN portal or at Common Service Centers (CSCs).`
  },
  {
    name: "PMFBY (Pradhan Mantri Fasal Bima Yojana)",
    description: `Objective: Crop insurance against natural calamities, pests, and diseases.
Benefit: Premiums: 2% for Kharif, 1.5% for Rabi, 5% for horticultural crops.
Eligibility: Farmers cultivating notified crops in designated areas.
How to Apply: Register through state nodal agency, local bank, or online at the PMFBY portal.`
  },
  {
    name: "Kisan Credit Card (KCC) Scheme",
    description: `Objective: Short-term credit for crop production and agricultural needs.
Benefit: Low-interest loans with flexible repayment terms.
Eligibility: Farmers in crop production, animal husbandry, or fisheries.
How to Apply: Apply at nationalized, co-operative, or rural banks; documentation includes land records and ID proof.`
  },
  {
    name: "PMKSY (Pradhan Mantri Krishi Sinchayee Yojana)",
    description: `Objective: Enhance irrigation coverage and water-use efficiency.
Benefit: Subsidies for irrigation infrastructure and micro-irrigation systems.
Eligibility: All farmers; priority to water-scarce regions.
How to Apply: Through state agriculture departments or local irrigation offices.`
  },
  {
    name: "Soil Health Card Scheme",
    description: `Objective: Assess soil health and promote balanced fertilizer use.
Benefit: Soil health cards with nutrient management recommendations.
Eligibility: All farmers.
How to Apply: Contact the state agriculture department or local agriculture office.`
  },
  {
    name: "Agriculture Infrastructure Fund (AIF)",
    description: `Objective: Develop post-harvest infrastructure like cold storage and warehouses.
Benefit: Interest subvention and credit guarantee support.
Eligibility: Farmers, FPOs, and agri-entrepreneurs.
How to Apply: Online via AIF portal or through designated banks.`
  },
  {
    name: "Mission for Aatmanirbharta in Pulses",
    description: `Objective: Increase pulse production and reduce import dependency.
Benefit: Integrated support across 36 schemes with ₹11,440 crore outlay.
How to Apply: Contact local agriculture offices for guidance on scheme participation.`
  },
  {
    name: "PM Dhan Dhaanya Krishi Yojana (PM-DDKY)",
    description: `Objective: Boost productivity and promote sustainable farming.
Benefit: Crop diversification, post-harvest storage, irrigation, credit facilitation. Outlay: ₹24,000 crore.
How to Apply: Through district agriculture offices or online via the PM-KISAN/PMKSY portals.`
  }
];

const tnSchemes = [
  {
    name: "Agricultural Mechanization Scheme",
    description: `Objective: Enhance farm productivity through modern equipment.
Benefit: Subsidies for paddy transplanters, power weeders, power tillers; establishment of custom hiring centers.
Target: 17,000 farmers.
How to Apply: Contact the District Agriculture Officer (DAO) or local agriculture mechanization offices.`
  },
  {
    name: "Chief Minister’s Farmers’ Welfare Service Centres",
    description: `Objective: Provide comprehensive support at the grassroots level.
Benefit: Seeds, fertilizers, expert guidance, modern agricultural techniques.
Implementation: 1,000 centers across the state.
How to Apply: Visit the nearest Farmers’ Welfare Service Centre or District Agriculture Office.`
  },
  {
    name: "Horticulture Loan Scheme",
    description: `Objective: Promote horticultural activities.
Benefit: Loans ₹25,000–₹2,00,000 per 0.4 hectare; interest 11–12.75%.
Eligibility: Farmers in horticulture activities.
How to Apply: Apply through Primary Cooperative Agriculture and Rural Development Bank or District Horticulture Offices.`
  },
  {
    name: "Subsidy Scheme for Agricultural Value Addition Centres",
    description: `Objective: Encourage value addition in agriculture.
Benefit: 25% investment subsidy (max ₹1.5 crore); additional 10% for women/SC/ST/backward area entrepreneurs; 5% interest subsidy for 5 years.
Target: Processing crops like tomato, chilli, turmeric, banana, mango, drumstick, millets.
How to Apply: Through Tamil Nadu Agricultural Marketing Board or District Industries Centers.`
  },
  {
    name: "Solar Pump Subsidy Scheme",
    description: `Objective: Promote renewable energy in agriculture.
Benefit: Up to 70% subsidy on solar pump sets.
Target: 1,000 farmers.
How to Apply: Through District Agriculture Office or Tamil Nadu Energy Development Agency (TEDA).`
  },
  {
    name: "Malaivazh Uzhavar Munnetra Thittam (MUMT)",
    description: `Objective: Support hill farmers in upland regions.
Benefit: Minor millet cultivation, vegetable crops, farm mechanization, micro-irrigation, integrated farming, KCC provision.
How to Apply: Contact the District Agriculture Office or local MUMT program office.`
  },
  {
    name: "Uzhavar Sandhai (Farmers’ Market)",
    description: `Objective: Facilitate direct marketing of farm produce.
Benefit: Eliminates middlemen; farmers get full profit.
How to Apply: Register with the Tamil Nadu State Agricultural Marketing Board or visit local Uzhavar Sandhai.`
  },
  {
    name: "Kudimaramathu Scheme",
    description: `Objective: Restore minor irrigation tanks and lakes.
Benefit: Community maintenance; improves groundwater levels and soil fertility.
How to Apply: Through local Panchayats or District Water Resources Department offices.`
  },
  {
    name: "TN-IAMWARM Project",
    description: `Objective: Modernize irrigation and restore water bodies.
Benefit: Water-saving technologies, improved crop production, new crops; World Bank supported.
How to Apply: Contact District Agriculture Office or TN-IAMWARM project office.`
  }
];

function SchemeTable({ title, schemes, schemeHeaders }) {
  return (
    <>
      <div style={styles.tableTitle}>{title}</div>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>{schemeHeaders.sn}</th>
            <th style={styles.th}>{schemeHeaders.schemeName}</th>
            <th style={styles.th}>{schemeHeaders.description}</th>
          </tr>
        </thead>
        <tbody>
          {schemes.map((sch, idx) => (
            <tr key={sch.name}>
              <td style={{ ...styles.td, ...styles.sn }}>{idx + 1}</td>
              <td style={{ ...styles.td, ...styles.schemeName }}>{sch.name}</td>
              <td style={{ ...styles.td, ...styles.desc }}>{sch.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function GovtSchemes({ onLogout }) {
  const navigate = useNavigate();
  const { translate } = useLanguage();

  const [central, setCentral] = useState(centralSchemes);
  const [tn, setTN] = useState(tnSchemes);
  const [tableTitles, setTableTitles] = useState({
    central: "Central Government Agricultural Schemes",
    tn: "🌾 Tamil Nadu State Agricultural Schemes"
  });
  const [schemeHeaders, setSchemeHeaders] = useState({
    sn: "S.no",
    schemeName: "Scheme Name",
    description: "Description"
  });

  useEffect(() => {
    async function doTranslateSchemes() {
      setTableTitles({
        central: await translate("Central Government Agricultural Schemes"),
        tn: await translate("🌾 Tamil Nadu State Agricultural Schemes")
      });
      setSchemeHeaders({
        sn: await translate("S.no"),
        schemeName: await translate("Scheme Name"),
        description: await translate("Description")
      });
      setCentral(
        await Promise.all(
          centralSchemes.map(async s => ({
            name: await translate(s.name),
            description: await translate(s.description)
          }))
        )
      );
      setTN(
        await Promise.all(
          tnSchemes.map(async s => ({
            name: await translate(s.name),
            description: await translate(s.description)
          }))
        )
      );
    }
    doTranslateSchemes();
  }, [translate]);

  return (
    <>
      <div style={styles.bg} />
      <div style={styles.topRight}>
        <button style={styles.backBtn} onClick={() => navigate("/home")}>
          <span role="img" aria-label="back">🔙</span> Back
        </button>
      </div>
      <div style={styles.card}>
        <SchemeTable title={tableTitles.central} schemes={central} schemeHeaders={schemeHeaders} />
        <SchemeTable title={tableTitles.tn} schemes={tn} schemeHeaders={schemeHeaders} />
      </div>
    </>
  );
}
