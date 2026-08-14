function SearchStudent({
  search,
  setSearch,
  courseFilter,
  setCourseFilter,
  genderFilter,
  setGenderFilter,
  students = [],
}) {
  // Get unique courses from students
  const courses = [
    ...new Set(
      students
        .map((student) => student.course)
        .filter(Boolean)
    ),
  ].sort();

  const hasFilters =
    search.trim() ||
    courseFilter ||
    genderFilter;

  const handleClearFilters = () => {
    setSearch("");
    setCourseFilter("");
    setGenderFilter("");
  };

  return (
    <div className="search-filter-card">
      {/* =========================
          SEARCH
      ========================== */}

      <div className="search-input-wrapper">
        <span
          className="search-icon"
          aria-hidden="true"
        >
          🔍
        </span>

        <input
          type="search"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search students by name, email, phone..."
          aria-label="Search students"
        />

        {search && (
          <button
            type="button"
            className="search-clear-button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            ×
          </button>
        )}
      </div>

      {/* =========================
          COURSE FILTER
      ========================== */}

      <div className="filter-select-wrapper">
        <span
          className="filter-icon"
          aria-hidden="true"
        >
          📚
        </span>

        <select
          value={courseFilter}
          onChange={(e) =>
            setCourseFilter(e.target.value)
          }
          aria-label="Filter by course"
        >
          <option value="">
            All Courses
          </option>

          {courses.map((course) => (
            <option
              key={course}
              value={course}
            >
              {course}
            </option>
          ))}
        </select>
      </div>

      {/* =========================
          GENDER FILTER
      ========================== */}

      <div className="filter-select-wrapper">
        <span
          className="filter-icon"
          aria-hidden="true"
        >
          👤
        </span>

        <select
          value={genderFilter}
          onChange={(e) =>
            setGenderFilter(e.target.value)
          }
          aria-label="Filter by gender"
        >
          <option value="">
            All Genders
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>

          <option value="Other">
            Other
          </option>
        </select>
      </div>

      {/* =========================
          CLEAR FILTERS
      ========================== */}

      {hasFilters && (
        <button
          type="button"
          className="clear-filter-button"
          onClick={handleClearFilters}
        >
          <span>↺</span>
          Clear
        </button>
      )}
    </div>
  );
}

export default SearchStudent;