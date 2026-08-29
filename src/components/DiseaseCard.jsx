function DiseaseCard({
    diseases,
    diseaseDetails,
    addFavorite,
    onDiseaseSelect,
}) {
    async function copyDiseaseInfo() {
        if (!diseaseDetails) {
            return;
        }

        const text = `
Disease: ${diseaseDetails.title}
Source: ${diseaseDetails.source}
    `.trim();

        await navigator.clipboard.writeText(text);
    }

    return (
        <div className="results-area">
            <article className="disease-card">

                {/* HEADER */}
                <div className="disease-header">
                    <h2>Matching Conditions</h2>

                    <p>
                        {diseases.length} matching conditions found
                    </p>

                    <p className="source-label">
                        Condition search source · NLM Clinical Tables
                    </p>
                </div>


                {/* CONDITION RESULTS */}
                <ul className="disease-list">
                    {diseases.map((disease) => (
                        <li
                            className="disease-item"
                            key={disease.id}
                        >
                            <p className="disease-name">
                                {disease.name}
                            </p>

                            <p className="icd-code">
                                ICD-10 · {disease.icd10 || "Not available"}
                            </p>

                            <div className="disease-actions">
                                <button
                                    className="details-button"
                                    type="button"
                                    onClick={() => onDiseaseSelect(disease)}
                                >
                                    View Details
                                </button>

                                <button
                                    className="save-button"
                                    type="button"
                                    onClick={() =>
                                        addFavorite({
                                            id: disease.id,
                                            name: disease.name,
                                            type: "disease",
                                        })
                                    }
                                >
                                    Save Disease
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>


                {/* SELECTED DISEASE DETAILS */}
                {diseaseDetails && (
                    <section className="disease-details">

                        <div className="disease-details-header">
                            <div>
                                <h3>{diseaseDetails.title}</h3>

                                <p className="source-label">
                                    Health information source · {diseaseDetails.source}
                                </p>
                            </div>

                            <button
                                className="copy-button"
                                type="button"
                                onClick={copyDiseaseInfo}
                            >
                                Copy Disease Info
                            </button>
                        </div>


                        <div
                            className="disease-details-content"
                            dangerouslySetInnerHTML={{
                                __html: diseaseDetails.summary,
                            }}
                        />


                        {diseaseDetails.url && (
                            <a
                                className="read-more-link"
                                href={diseaseDetails.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Read full article on MedlinePlus →
                            </a>
                        )}

                    </section>
                )}

            </article>
        </div>
    );
}

export default DiseaseCard;