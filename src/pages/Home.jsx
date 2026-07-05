import { useEffect, useState } from "react";
import { hotelService } from "../services/api";
import HotelCard from "../components/HotelCard";
import FilterSidebar from "../components/FilterSidebar";

const Home = () => {
	const [hotels, setHotels] = useState([]);
	const [loading, setLoading] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalCount, setTotalCount] = useState(0);
	const limit = 15;

	const INITIAL_FILTERS = {
		search: "",
		min_price: "",
		max_price: "",
		min_rating: "",
		sort_by: "",
		limit: 15,
		skip: 0,
	};

	const [filters, setFilters] = useState(INITIAL_FILTERS);

	const updateFilter = (key, value) => {
		setFilters((prev) => ({ ...prev, [key]: value, skip: 0 }));
		setCurrentPage(1);
	};

	const clearFilters = () => {
		setFilters(INITIAL_FILTERS);
		setCurrentPage(1);
	};

	useEffect(() => {
		setLoading(true);

		const queryParams = {
			...filters,
			skip: (currentPage - 1) * limit,
		};

		hotelService
			.getAll(queryParams)
			.then((response) => {
				setHotels(response.data);
				setTotalCount(response.count);
				setLoading(false);
			})
			.catch((err) => {
				console.error(err);
				setLoading(false);
			});
	}, [currentPage, filters]);

	const totalPages = Math.ceil(totalCount / limit);

	return (
		<div className="container mx-auto px-4 py-8">
			<h1 className="text-3xl font-bold mb-8">Available Hotels</h1>
			<div className="flex gap-6">
				<aside className="w-1/4">
					<FilterSidebar filters={filters} onUpdate={updateFilter} onClear={clearFilters} />
				</aside>
				<main className="w-3/4">
					{loading ? (
						<div className="text-center">Loading...</div>
					) : (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{hotels.map((hotel) => (
								<HotelCard key={hotel.id} hotel={hotel} />
							))}
						</div>
					)}

					<div className="flex justify-center items-center mt-8 gap-2">
						<button
							disabled={currentPage === 1}
							onClick={() => setCurrentPage(1)}
							className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
						>
							&lt;&lt;
						</button>

						<button
							disabled={currentPage === 1}
							onClick={() => setCurrentPage((prev) => prev - 1)}
							className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
						>
							&lt;
						</button>

						<span className="px-4 py-1 font-medium">
							{currentPage} / {totalPages}
						</span>

						<button
							disabled={currentPage === totalPages}
							onClick={() => setCurrentPage((prev) => prev + 1)}
							className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
						>
							&gt;
						</button>

						<button
							disabled={currentPage === totalPages}
							onClick={() => setCurrentPage(totalPages)}
							className="px-3 py-1 border rounded hover:bg-gray-100 disabled:opacity-50"
						>
							&gt;&gt;
						</button>
					</div>
				</main>
			</div>
		</div>
	);
};

export default Home;
