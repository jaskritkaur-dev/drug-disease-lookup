const API_URL =
    "https://rxnav.nlm.nih.gov/REST/rxcui.json?name=";

export async function searchDrug(drugName) {
    const response = await fetch(
        `${API_URL}${encodeURIComponent(drugName)}`
    );
    if (!response.ok) {
        throw new Error("Failed to fetch drug data");
    }

    const data = await response.json();

    const rxcui = data.idGroup?.rxnormId?.[0];

    if (!rxcui) {
        return null;
    }

    const detailsResponse = await fetch(
        `https://rxnav.nlm.nih.gov/REST/rxcui/${rxcui}/properties.json`
    );
    if (!detailsResponse.ok) {
        throw new Error("Failed to fetch drug details");
    }

    const detailsData = await detailsResponse.json();

    const relatedResponse = await fetch(
        `https://rxnav.nlm.nih.gov/REST/rxcui/${rxcui}/allrelated.json`
    );
    if (!relatedResponse.ok) {
        throw new Error("Failed to fetch related drug data");
    }

    const relatedData = await relatedResponse.json();

    const conceptGroups =
        relatedData.allRelatedGroup?.conceptGroup || [];

    const brandGroup = conceptGroups.find(
        (group) => group.tty === "BN"
    );

    const relatedBrands =
        brandGroup?.conceptProperties?.slice(0, 6) || [];

    return {
        ...detailsData.properties,
        relatedBrands,
    };
}
export async function searchDisease(searchTerm) {
    const response = await fetch(
        `https://clinicaltables.nlm.nih.gov/api/conditions/v3/search?terms=${encodeURIComponent(searchTerm)}&ef=icd10cm_codes`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch disease data");
    }
    const data = await response.json();

    const ids = data[1] || [];
    const extraFields = data[2] || {};
    const results = data[3] || [];

    const icdCodes = extraFields.icd10cm_codes || [];

    return results.map((item, index) => ({
        id: ids[index],
        name: item[0],
        icd10: icdCodes[index] || null,
    }));
}

export async function getDiseaseDetails(icd10) {
    const response = await fetch(
        `https://connect.medlineplus.gov/service?mainSearchCriteria.v.cs=2.16.840.1.113883.6.90&mainSearchCriteria.v.c=${encodeURIComponent(icd10)}&knowledgeResponseType=application/json`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch disease details");
    }
    const data = await response.json();

    const entry = data.feed?.entry?.[0];

    if (!entry) {
        return null;
    }

    return {
        title: entry.title?._value || "",
        summary: entry.summary?._value || "",
        url: entry.link?.[0]?.href || "",
        source: "MedlinePlus",
    };
}
export async function getDrugLabelDetails(drugName) {
    const response = await fetch(
        `https://api.fda.gov/drug/label.json?search=openfda.generic_name:"${encodeURIComponent(drugName)}"&limit=1`
    );

    if (!response.ok) {
        return null;
    }

    const data = await response.json();

    const result = data.results?.[0];

    if (!result) {
        return null;
    }

    return {
        brandName: result.openfda?.brand_name?.[0] || "",
        genericName: result.openfda?.generic_name?.[0] || "",
        manufacturer: result.openfda?.manufacturer_name?.[0] || "",
        route: result.openfda?.route?.[0] || "",
        productType: result.openfda?.product_type?.[0] || "",
        activeIngredient: result.active_ingredient?.[0] || "",
        purpose: result.purpose?.[0] || "",
        indications: result.indications_and_usage?.[0] || "",
        warnings: result.warnings?.[0] || "",
        dosage: result.dosage_and_administration?.[0] || "",
        source: "openFDA",
    };
}


