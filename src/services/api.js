const API_URL =
    "https://rxnav.nlm.nih.gov/REST/rxcui.json?name=";

export async function searchDrug(drugName) {
    const response = await fetch(
        `${API_URL}${encodeURIComponent(drugName)}`
    );

    const data = await response.json();

    const rxcui = data.idGroup?.rxnormId?.[0];

    if (!rxcui) {
        return null;
    }

    const detailsResponse = await fetch(
        `https://rxnav.nlm.nih.gov/REST/rxcui/${rxcui}/properties.json`
    );

    const detailsData = await detailsResponse.json();

    return detailsData.properties;
}