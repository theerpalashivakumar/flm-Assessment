import { useEffect, useState } from "react"
import useDebouceSearch from "../hooks/useDebounceSearch"
import { COMPANIES_DATA } from "../assets/data/companiesData"

export const FilterPanel = ({ filters, onFilterChange, onReset }) => {
  const [searchInput, setSearchInput] = useState("")
  const debouncedSearch = useDebouceSearch(searchInput,300)

  useEffect(() => {
    onFilterChange("search", debouncedSearch)
  }, [debouncedSearch])

  const industries = [...new Set(COMPANIES_DATA.map((c) => c.industry))].sort()
  const locations = [...new Set(COMPANIES_DATA.map((c) => c.location))].sort()

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filters</h3>
        <button className="btn-reset" onClick={onReset}>
          Reset All
        </button>
      </div>

      <div className="filter-group">
        <label>Search by Name</label>
        <input
          type="text"
          placeholder="Search companies..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="filter-group">
        <label>Industry</label>
        <select
          value={filters.industry}
          onChange={(e) => onFilterChange("industry", e.target.value)}
          className="filter-select">
          <option value="">All Industries</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Location</label>
        <select
          value={filters.location}
          onChange={(e) => onFilterChange("location", e.target.value)}
          className="filter-select">
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Status</label>
        <select
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
          className="filter-select">
          <option value="">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Employees</label>
        <div className="range-inputs">
          <input
            type="number"
            placeholder="Min"
            value={filters.minEmployees}
            onChange={(e) => onFilterChange("minEmployees", e.target.value)}
            className="filter-input-small"
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={filters.maxEmployees}
            onChange={(e) => onFilterChange("maxEmployees", e.target.value)}
            className="filter-input-small"
          />
        </div>
      </div>
    </div>
  )
}
