import { useDispatch, useSelector } from "react-redux";
import { setPage } from '../redux/reducers/productSlice';

const Pagination = () => {
    const dispatch = useDispatch();
    const { page, totalPages } = useSelector((state) => state.products);

    return (
        <>
            <div>
                {Array.from({ length: totalPages }).map((p, i) => (
                    <button key={i} onClick={() => dispatch(setPage(i + 1))}>{i + 1}</button>
                ))}
            </div>
        </>
    )
}
export default Pagination;
