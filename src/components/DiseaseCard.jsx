function DiseaseCard({ diseases, diseaseDetails, addFavorite, onDiseaseSelect, }) {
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
        <div>
            <h2>Matching Conditions</h2>
            <p>{diseases.length} matching conditions found</p>
            <p>Condition search source: NLM Clinical Tables</p>

            <ul>
                {diseases.map((disease) => (
                    <li key={disease.id}>
                        {disease.name}
                        <p>ICD-10: {disease.icd10 || "Not available"}</p>

                        <button
                            type="button"
                            onClick={() => onDiseaseSelect(disease)}
                        >
                            View Details
                        </button>
                        <button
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
                    </li>
                ))}
            </ul>

            {diseaseDetails && (
                <div>
                    <h3>{diseaseDetails.title}</h3>

                    <button
                        type="button"
                        onClick={copyDiseaseInfo}
                    >
                        Copy Disease Info
                    </button>
                    <p>
                        Health information source: {diseaseDetails.source}
                    </p>

                    <div
                        dangerouslySetInnerHTML={{
                            __html: diseaseDetails.summary,
                        }}
                    />

                    {diseaseDetails.url && (
                        <a
                            href={diseaseDetails.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            Read more on MedlinePlus
                        </a>
                    )}
                </div>
            )}
        </div>
    );
}

export default DiseaseCard;