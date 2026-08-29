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
        <div className="results-area">
            <article className="drug-card">

                {/* RESULT HEADER */}
                <div className="result-header">
                    <div className="result-header-top">
                        <div>
                            <h2 className="result-title">{drug.name}</h2>

                            <p className="result-subtitle">
                                Drug terminology and official label information
                            </p>

                            <div className="badge-row">
                                <span className="badge badge-primary">
                                    RxCUI {drug.rxcui}
                                </span>

                                <span className="badge">
                                    {drug.tty}
                                </span>

                                <span className="badge">
                                    {drug.language}
                                </span>
                            </div>

                            <p className="source-label">
                                Drug terminology source · RxNorm
                            </p>
                        </div>

                        <div className="result-actions">
                            <button
                                className="save-button"
                                type="button"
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
                                className="copy-button"
                                type="button"
                                onClick={copyDrugInfo}
                            >
                                Copy Info
                            </button>
                        </div>
                    </div>
                </div>


                {/* RELATED BRANDS */}
                {drug.relatedBrands?.length > 0 && (
                    <section className="brand-section">
                        <h3>Related Brand Names</h3>

                        <p className="brand-count">
                            {drug.relatedBrands.length} related brands shown
                        </p>

                        <ul className="brand-list">
                            {drug.relatedBrands.map((brand) => (
                                <li
                                    className="brand-item"
                                    key={brand.rxcui}
                                >
                                    {brand.name}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}


                {/* OPENFDA INFORMATION */}
                {drugDetails && (
                    <section className="drug-information">
                        <h3>Drug Information</h3>

                        <div className="info-grid">

                            <div className="info-field">
                                <p className="info-label">
                                    Generic Name
                                </p>

                                <p className="info-value">
                                    {drugDetails.genericName || "Not available"}
                                </p>
                            </div>


                            <div className="info-field">
                                <p className="info-label">
                                    Brand Name
                                </p>

                                <p className="info-value">
                                    {drugDetails.brandName || "Not available"}
                                </p>
                            </div>


                            <div className="info-field">
                                <p className="info-label">
                                    Manufacturer
                                </p>

                                <p className="info-value">
                                    {drugDetails.manufacturer || "Not available"}
                                </p>
                            </div>


                            <div className="info-field">
                                <p className="info-label">
                                    Route
                                </p>

                                <p className="info-value">
                                    {drugDetails.route || "Not available"}
                                </p>
                            </div>


                            <div className="info-field">
                                <p className="info-label">
                                    Product Type
                                </p>

                                <p className="info-value">
                                    {drugDetails.productType || "Not available"}
                                </p>
                            </div>

                        </div>


                        {drugDetails.activeIngredient && (
                            <div className="medical-section">
                                <h4>Active Ingredient</h4>

                                <p>
                                    {drugDetails.activeIngredient}
                                </p>
                            </div>
                        )}


                        {drugDetails.purpose && (
                            <div className="medical-section">
                                <h4>Purpose</h4>

                                <p>
                                    {drugDetails.purpose}
                                </p>
                            </div>
                        )}


                        {drugDetails.indications && (
                            <div className="medical-section">
                                <h4>Uses</h4>

                                <p>
                                    {drugDetails.indications}
                                </p>
                            </div>
                        )}


                        {drugDetails.warnings && (
                            <div className="medical-section warning-section">
                                <h4>Warnings</h4>

                                <p>
                                    {drugDetails.warnings}
                                </p>
                            </div>
                        )}


                        {drugDetails.dosage && (
                            <div className="medical-section">
                                <h4>Dosage & Administration</h4>

                                <p>
                                    {drugDetails.dosage}
                                </p>
                            </div>
                        )}


                        <p className="source-label">
                            Drug label information source · {drugDetails.source}
                        </p>
                    </section>
                )}

            </article>
        </div>
    );
}

export default DrugCard;