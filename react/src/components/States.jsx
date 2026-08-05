import { useContext, useState } from 'react';
import { CountContext } from '../context/Count';

const States = () => {
    const { increment, decrement, count } = useContext(CountContext);
    
    // Track mouse offsets and drag state
    const [offsetX, setOffsetX] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);

    // Hard boundaries (how many pixels left or right the pill can physically move)
    const DRAG_LIMIT = 50; 

    const handleMouseDown = (e) => {
        setIsDragging(true);
        // Track where the mouse clicked relative to the current position
        setStartX(e.clientX - offsetX);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;

        const currentOffset = e.clientX - startX;
        
        // Strictly lock the position between -DRAG_LIMIT and +DRAG_LIMIT
        const boundedOffset = Math.max(-DRAG_LIMIT, Math.min(DRAG_LIMIT, currentOffset));
        
        setOffsetX(boundedOffset);
    };

    const handleMouseUpOrLeave = () => {
        if (!isDragging) return;
        setIsDragging(false);

        // Check the final resting position when released to trigger your Context actions
        if (offsetX >= DRAG_LIMIT) {
            increment(); // Dragged all the way to the right
        } else if (offsetX <= -DRAG_LIMIT) {
            decrement(); // Dragged all the way to the left
        }

        // Snap the inner circle back to the perfect center smoothly
        setOffsetX(0);
    };

    return (
        <div className='main bg-white/80 h-screen mx-auto flex flex-col items-center justify-center select-none'>
            <div className='flex flex-row items-center justify-center'>
                
                {/* Parent Track/Pill */}
                <div className="flex flex-row gap-6 items-center justify-center mx-auto bg-black/60 p-3 w-[300px] h-[80px] shadow-lg rounded-full relative overflow-hidden">
                    
                    <button onClick={decrement} className='text-4xl text-gray-400 hover:text-white select-none transition-colors z-10'> - </button>
                    
                    {/* Draggable Number Node */}
                    <p 
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUpOrLeave}
                        onMouseLeave={handleMouseUpOrLeave}
                        style={{ 
                            transform: `translateX(${offsetX}px)`,
                            transition: isDragging ? 'none' : 'transform 200ms ease-out' 
                        }}
                        className={`text-2xl w-[60px] h-[60px] flex items-center justify-center rounded-full bg-[#787878] text-white font-semibold shadow-md select-none z-20
                            ${isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab hover:bg-[#888888]'}`}
                    >
                        {count}
                    </p>
                    
                    <button onClick={increment} className='text-4xl text-gray-400 hover:text-white select-none transition-colors z-10'> + </button>
                </div>
            </div>
        </div>
    );
};

export default States;
