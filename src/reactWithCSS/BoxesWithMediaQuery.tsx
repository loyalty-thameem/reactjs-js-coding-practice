// import './BoxesWithMediaQuery.css';

function BoxesWithMediaQuery() {
  return (
    <div className="box-container">
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="box">
          {item}
        </div>
      ))}
    </div>
  );
}
export default BoxesWithMediaQuery;
