import { useEffect, useState } from "react"
import { FilterPanel } from "../../components/FilterPanel"
import { CompanyCard } from "../../components/CompanyCard"
import { COMPANIES_DATA } from "../../assets/data/companiesData"
const Companies = () => {
  const [companies] = useState(COMPANIES_DATA)
  const [filteredCompanies, setFilteredCompanies] = useState(COMPANIES_DATA)
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: "",
    industry: "",
    location: "",
    status: "",
    minEmployees: "",
    maxEmployees: "",
  })
  const [viewMode, setViewMode] = useState("grid") //by default taken the grid view

  useEffect(() => {
    setTimeout(() => setLoading(false), 500)
  }, [])

  useEffect(() => {
    let filtered = [...companies]

    if (filters.search) {
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    if (filters.industry) {
      filtered = filtered.filter((c) => c.industry === filters.industry)
    }

    if (filters.location) {
      filtered = filtered.filter((c) => c.location === filters.location)
    }

    if (filters.status) {
      const isActive = filters.status === "active"
      filtered = filtered.filter((c) => c.isActive === isActive)
    }

    if (filters.minEmployees) {
      filtered = filtered.filter(
        (c) => c.employees >= parseInt(filters.minEmployees)
      )
    }

    if (filters.maxEmployees) {
      filtered = filtered.filter(
        (c) => c.employees <= parseInt(filters.maxEmployees)
      )
    }

    setFilteredCompanies(filtered)
  }, [filters, companies])

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const handleReset = () => {
    setFilters({
      search: "",
      industry: "",
      location: "",
      status: "",
      minEmployees: "",
      maxEmployees: "",
    })
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading companies...</p>
      </div>
    )
  }
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Company Management Dashboard</h1>
        <p>Browse and filter through {companies.length} companies</p>
      </header>

      <div className="main-content">
        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        <div className="content-area">
          <div className="content-header">
            <div className="results-info">
              <h2>Companies</h2>
              <span className="count">{filteredCompanies.length} results</span>
            </div>
            <div className="view-toggle">
              <button
                className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => setViewMode("grid")}>
                Grid
              </button>
              <button
                className={`view-btn ${viewMode === "table" ? "active" : ""}`}
                onClick={() => setViewMode("table")}>
                Table
              </button>
            </div>
          </div>

          {filteredCompanies.length === 0 ? (
            <div className="no-results">
              <p>No companies found matching your filters.</p>
              <button className="btn-reset" onClick={handleReset}>
                Clear Filters
              </button>
            </div>
          ) : viewMode === "grid" ? (
            <div className="companies-grid">
              {filteredCompanies.map((company) => (
                <CompanyCard key={company.id} company={company} />
              ))}
            </div>
          ) : (
            <div className="table-container">
              <table className="companies-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Industry</th>
                    <th>Location</th>
                    <th>Employees</th>
                    <th>Status</th>
                    <th>Founded</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanies.map((company) => (
                    <tr key={company.id}>
                      <td className="company-name">{company.name}</td>
                      <td>{company.industry}</td>
                      <td>{company.location}</td>
                      <td>{company.employees}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            company.isActive ? "active" : "inactive"
                          }`}>
                          {company.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td>{new Date(company.founded).getFullYear()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Companies
