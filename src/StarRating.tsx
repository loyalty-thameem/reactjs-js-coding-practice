import { useState } from 'react';

function StarRating() {
  const [rating, setRating] = useState<number>(0);
  const [isHover, setIsHover] = useState<number>(0);

  return (
    <div style={{ fontSize: '2rem', cursor: 'pointer', display: 'flex' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <div
          key={star}
          onClick={() => setRating(star)}
          onMouseEnter={() => setIsHover(star)}
          onMouseLeave={() => setIsHover(0)}
          style={{ color: star <= (isHover || rating) ? 'gold' : 'gray' }}
        >
          ٭
        </div>
      ))}
      <p>{`Rating is : ${rating}`}</p>
    </div>
  );
}
export default StarRating;
