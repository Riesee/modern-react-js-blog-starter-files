
const Pagination = ({ onPageChange, currentPage, blogs, pageSize }) => {
  const totalPages = Math.ceil(blogs.length / pageSize)
  
  const renderPaginationLinks = () => {
    return Array.from({length: totalPages}, (_, i) => i + 1 ).map((pageNumber) => (
      <li className={pageNumber === currentPage ? "activerPagination" : ""} key={pageNumber}>
        <a onClick={() => onPageChange(pageNumber)} href="#">{pageNumber}</a>
      </li>
    ))
  }
  return (
    <ul className="pagination my-8 flex-wrap gap-4 ">
      <li className="">
        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage == 1} >Previous</button>
      </li>
      <div className="flex gap-1">
        {renderPaginationLinks()}
      </div>
      <li className="">
        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage == totalPages} >Next</button>
      </li>
    </ul>
  )
}

export default Pagination