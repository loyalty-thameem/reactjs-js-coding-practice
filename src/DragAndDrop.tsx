import { useState } from 'react';

function DragAndDrop() {
  const [draggable, setDraggable] = useState<boolean>(false);
  const handleStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('text/plain', 'drag-item');
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    if (data === 'drag-item') {
      setDraggable(true);
    }
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };
  return (
    <div>
      <div
        style={{ backgroundColor: 'blue', width: '300px', height: '300px' }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {draggable && (
          <div
            draggable
            onDragStart={handleStart}
            style={{
              backgroundColor: 'red',
              width: '100px',
              height: '100px',
              cursor: 'pointer',
            }}
          >
            Dropped!
          </div>
        )}
      </div>
      {!draggable && (
        <div
          draggable
          onDragStart={handleStart}
          style={{
            backgroundColor: 'red',
            width: '100px',
            height: '100px',
            cursor: 'grab',
          }}
        >
          Drag Me
        </div>
      )}
    </div>
  );
}
export default DragAndDrop;
