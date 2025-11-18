export const CompanyCard = ({ company }) => {
  const foundedYear = new Date(company.founded).getFullYear()

  return (
    <div className="company-card">
      <div className="card-header">
        <h3>{company.name}</h3>
        <span
          className={`status-badge ${
            company.isActive ? "active" : "inactive"
          }`}>
          {company.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="card-body">
        <div className="info-row">
          <span className="label">Industry:</span>
          <span className="value">{company.industry}</span>
        </div>
        <div className="info-row">
          <span className="label">Location:</span>
          <span className="value">{company.location}</span>
        </div>
        <div className="info-row">
          <span className="label">Employees:</span>
          <span className="value">{company.employees}</span>
        </div>
        <div className="info-row">
          <span className="label">Founded:</span>
          <span className="value">{foundedYear}</span>
        </div>
        <p className="description">{company.description}</p>
        <div className="tags">
          {company.tags.map((tag, idx) => (
            <span key={idx} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
