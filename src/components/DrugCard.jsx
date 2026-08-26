function DrugCard({ drug, drugDetails, addFavorite }) {
    async function copyDrugInfo() {
        const text = `
Drug: ${drug.name}
RxCUI: ${drug.rxcui}
Generic Name: ${drugDetails?.genericName || "Not available"}
Brand Name: ${drugDetails?.brandName || "Not available"}
Manufacturer: ${drugDetails?.manufacturer || "Not available"}
Route: ${drugDetails?.route || "Not available"}
Product Type: ${drugDetails?.productType || "Not available"}
  `.trim();

        await navigator.clipboard.writeText(text);
    }
    return (
        <div>
            <h2>{drug.name}</h2>

            <button
                onClick={() =>
                    addFavorite({
                        id: drug.rxcui,
                        name: drug.name,
                        type: "drug",
                    })
                }
            >
                Save Drug
            </button>
            <button
                type="button"
                onClick={copyDrugInfo}
            >
                Copy Drug Info
            </button>
            <p>RxCUI: {drug.rxcui}</p>
            <p>Language: {drug.language}</p>
            <p>Type: {drug.tty}</p>
            <p>Drug terminology source: RxNorm</p>

            {drug.relatedBrands?.length > 0 && (
                <div>
                    <h3>Related Brand Names</h3>
                    <p>
                        {drug.relatedBrands.length} related brands shown
                    </p>

                    <ul>
                        {drug.relatedBrands.map((brand) => (
                            <li key={brand.rxcui}>{brand.name}</li>
                        ))}
                    </ul>
                </div>
            )}

            {drugDetails && (
                <div>
                    <h3>Drug Information</h3>

                    <p>Generic Name: {drugDetails.genericName || "Not available"}</p>
                    <p>Brand Name: {drugDetails.brandName || "Not available"}</p>
                    <p>Manufacturer: {drugDetails.manufacturer || "Not available"}</p>
                    <p>Route: {drugDetails.route || "Not available"}</p>
                    <p>Product Type: {drugDetails.productType || "Not available"}</p>

                    {drugDetails.activeIngredient && (
                        <p>Active Ingredient: {drugDetails.activeIngredient}</p>
                    )}

                    {drugDetails.purpose && (
                        <p>Purpose: {drugDetails.purpose}</p>
                    )}

                    {drugDetails.indications && (
                        <div>
                            <h4>Uses</h4>
                            <p>{drugDetails.indications}</p>
                        </div>
                    )}

                    {drugDetails.warnings && (
                        <div>
                            <h4>Warnings</h4>
                            <p>{drugDetails.warnings}</p>
                        </div>
                    )}

                    {drugDetails.dosage && (
                        <div>
                            <h4>Dosage & Administration</h4>
                            <p>{drugDetails.dosage}</p>
                        </div>
                    )}

                    <p>Drug label information source: {drugDetails.source}</p>
                </div>
            )}
        </div>
    );
}

export default DrugCard;