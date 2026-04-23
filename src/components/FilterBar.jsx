const FilterBar = ({ filter, onChangeFilter }) => {
    return  (
    <div className="filter">
        <input type="text" value={filter} onChange= { (e) => onChangeFilter(e.target.value) } placeholder="Search..." />  
    </div>
    )
}

export default FilterBar;