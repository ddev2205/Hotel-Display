const FilterSidebar = ({ filters, onUpdate, onClear }) => {
	return (
		<div className="w-full p-4 border rounded-lg bg-gray-50">
			<div className="flex justify-between items-center mb-4">
				<h2 className="text-xl font-bold">Filters</h2>
				<button
					onClick={onClear}
					className="text-sm text-red-600 hover:underline"
				>
					Remove All
				</button>
			</div>

			<div className="mb-4">
				<label className="block text-sm font-medium">
					Search Name/Location
				</label>
				<input
					type="text"
					value={filters.search}
					onChange={(e) => onUpdate("search", e.target.value)}
					className="w-full p-2 border rounded mt-1"
					placeholder="e.g. Noida"
				/>
			</div>

			<div className="mb-4">
				<label className="block text-sm font-medium">Min Price</label>
				<input
					type="number"
					value={filters.min_price || ""}
					onChange={(e) => onUpdate("min_price", e.target.value)}
					className="w-full p-2 border rounded mt-1"
				/>
			</div>

			<div className="mb-4">
				<label className="block text-sm font-medium">Min Rating</label>
				<input
					type="number"
					step="0.1"
					value={filters.min_rating || ""}
					onChange={(e) => onUpdate("min_rating", e.target.value)}
					className="w-full p-2 border rounded mt-1"
				/>
			</div>

			<div className="mb-4">
				<label className="block text-sm font-medium">Max Price</label>
				<input
					type="number"
					value={filters.max_price || ""}
					onChange={(e) => onUpdate("max_price", e.target.value)}
					className="w-full p-2 border rounded mt-1"
				/>
			</div>

			<div>
				<label className="block text-sm font-medium">Order By</label>
				<select
					value={filters.order_by || ""}
					onChange={(e) => onUpdate("order_by", e.target.value)}
					className="w-full p-2 border rounded mt-1"
				>
					<option value="">Default</option>
					<option value="price">Price (Low to High)</option>
					<option value="-price">Price (High to Low)</option>
					<option value="-rating">Highest Rated</option>
				</select>
			</div>
		</div>
	);
};

export default FilterSidebar;
