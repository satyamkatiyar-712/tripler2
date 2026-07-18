import React, { useState, useEffect, useRef } from 'react';


const ActivityCard = ({ activity, onRemove }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-4 transition-all duration-300 hover:shadow-md group">
      
     
      <div className="w-full text-left px-4 md:px-6 py-4 flex items-center justify-between bg-white relative">
        
       
        <div 
          className="flex flex-1 items-center gap-3 md:gap-4 cursor-pointer min-w-0"
          onClick={() => setIsOpen(!isOpen)}
        >
          
          <div className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 shrink-0 mr-1 md:mr-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="12" r="1"></circle>
              <circle cx="9" cy="5" r="1"></circle>
              <circle cx="9" cy="19" r="1"></circle>
              <circle cx="15" cy="12" r="1"></circle>
              <circle cx="15" cy="5" r="1"></circle>
              <circle cx="15" cy="19" r="1"></circle>
            </svg>
          </div>

          
          <div className="w-20 md:w-24 shrink-0 text-xs md:text-sm font-bold text-orange-500 text-center uppercase tracking-wider">
            {activity.timePhase}
            <div className="text-[10px] md:text-xs text-gray-400 truncate mt-0.5">{activity.time}</div>
          </div>
          
          <div className="hidden md:block h-10 w-px bg-gray-200 shrink-0"></div>
          
          
          <div className="min-w-0 flex-1">
            <h4 className="text-base md:text-xl font-bold text-gray-900 truncate">{activity.place}</h4>
            <p className="text-xs md:text-sm text-gray-500 font-medium truncate mt-0.5">
              {activity.description}
            </p>
          </div>
        </div>

       
        <div className="flex items-center gap-2 md:gap-4 shrink-0 ml-2">
          
        
          <button 
            onClick={(e) => {
              e.stopPropagation(); 
              onRemove();
            }}
            className="text-black/80 hover:text-black transition-colors p-1.5 md:p-2 rounded-full hover:bg-red-50"
            title="Remove Activity"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>

         
          <div className={`transform transition-transform duration-300 pointer-events-none ${isOpen ? 'rotate-180' : ''}`}>
            <svg className="w-5 h-5 md:w-6 md:h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
          </div>
        </div>
      </div>

      
      <div className={`px-4 md:px-6 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-375 py-4 border-t border-gray-100' : 'max-h-0'}`}>
        
        <p className="text-sm md:text-base text-gray-700 mb-6 italic border-l-4 border-orange-300 pl-3">
          "{activity.whyVisit}"
        </p>

       
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase mb-1">Entry/Ticket</p>
            <p className="text-sm md:text-base font-semibold text-gray-900">{activity.ticketPrice}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase mb-1">Duration</p>
            <p className="text-sm md:text-base font-semibold text-gray-900">{activity.duration}</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase mb-1">Travel (From Last)</p>
            <p className="text-sm md:text-base font-semibold text-gray-900">{activity.travelMethod} ({activity.travelTime})</p>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl">
            <p className="text-[10px] md:text-xs text-gray-500 font-bold uppercase mb-1">Photo Spot</p>
            <p className="text-sm md:text-base font-semibold text-gray-900 truncate">{activity.bestPhotoSpot}</p>
          </div>
        </div>

        
        <div className="flex flex-col lg:flex-row gap-6 mb-6">
          <div className="flex-1">
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase mb-2">Pro Tips</p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {activity.tips?.map((tip, idx) => <li key={idx}>{tip}</li>)}
            </ul>
          </div>
          <div className="flex-1">
            <p className="text-xs md:text-sm text-gray-500 font-bold uppercase mb-2">Nearby Places</p>
            <div className="flex flex-wrap gap-2">
              {activity.nearbyPlaces?.map((place, idx) => (
                <span key={idx} className="bg-gray-100 text-gray-600 text-[10px] md:text-xs px-3 py-1 rounded-full font-medium">
                  {place}
                </span>
              ))}
            </div>
          </div>
        </div>

       
        {activity.aiInsight && (
          <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl flex gap-3 md:gap-4 items-start">
            <div className="text-xl md:text-2xl shrink-0">
              <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div>
              <p className="text-[10px] md:text-xs text-orange-600 font-bold uppercase mb-1 tracking-wider">AI Planning Insight</p>
              <p className="text-xs md:text-sm text-gray-800 font-medium leading-relaxed">
                {activity.aiInsight}
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};



export default function ResultDashboard({ data }) {
  if (!data) return null;

  const { tripSummary, budgetBreakdown, packing } = data;
  
  const [itineraryDays, setItineraryDays] = useState(data.days || []);
  const [activeDay, setActiveDay] = useState(itineraryDays[0]?.day);

  
  const dragItem = useRef();
  const dragOverItem = useRef();

  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const dayNum = parseInt(entry.target.id.replace('day-', ''));
            setActiveDay(dayNum);
          }
        });
      },
      { rootMargin: '-10% 0px -30% 0px' }
    );

    itineraryDays.forEach((d) => {
      const el = document.getElementById(`day-${d.day}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [itineraryDays]);

  const scrollToDay = (dayNum) => {
    const element = document.getElementById(`day-${dayNum}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRemoveActivity = (dayIndex, actIndex) => {
    const newDays = [...itineraryDays];
    newDays[dayIndex].activities.splice(actIndex, 1);
    setItineraryDays(newDays);
  };

  
  const dragStart = (e, dayIndex, actIndex) => {
    dragItem.current = { dayIndex, actIndex };
    e.target.style.opacity = '0.5';
  };

  const dragEnter = (e, dayIndex, actIndex) => {
    dragOverItem.current = { dayIndex, actIndex };
  };

  const drop = (e) => {
    e.target.style.opacity = '1';
    if (!dragItem.current || !dragOverItem.current) return;

    const copyDays = [...itineraryDays];
    const dragDay = dragItem.current.dayIndex;
    const dragAct = dragItem.current.actIndex;
    const dropDay = dragOverItem.current.dayIndex;
    const dropAct = dragOverItem.current.actIndex;

    
    if (dragDay === dropDay && dragAct === dropAct) return;

    const itemToMove = copyDays[dragDay].activities[dragAct];
    copyDays[dragDay].activities.splice(dragAct, 1);
    copyDays[dropDay].activities.splice(dropAct, 0, itemToMove);

    setItineraryDays(copyDays);
    
    dragItem.current = null;
    dragOverItem.current = null;
  };

  return (
    <div className="min-h-screen  bg-[#fafafa] text-gray-900 font-sans pb-20 w-full ">
      
     
      <div className="bg-white border-b border-gray-200 pt-16 md:pt-24 pb-8 md:pb-10 px-4 md:px-12 w-full">
        <div className="max-w-7xl mx-auto w-full">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight mb-4 md:mb-6 wrap-break-word">
            {tripSummary?.destination}
          </h1>
          
          <div className="flex flex-wrap gap-2 md:gap-3">
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 rounded-full font-bold text-xs md:text-sm text-gray-700">
              {tripSummary?.duration}
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 rounded-full font-bold text-xs md:text-sm text-gray-700">
              ₹{tripSummary?.budget?.toLocaleString() || tripSummary?.budget}
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 rounded-full font-bold text-xs md:text-sm text-gray-700">
              {tripSummary?.season} ({tripSummary?.weather})
            </span>
            <span className="px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 rounded-full font-bold text-xs md:text-sm text-gray-700">
              {tripSummary?.transport}
            </span>
          </div>
        </div>
      </div>

     
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-10 flex flex-col lg:flex-row gap-8 w-full relative">
        
        {/* Left Sticky Sidebar (Navigation + ScrollSpy) */}
        <div className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-10 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Trip Overview</h3>
            <ul className="space-y-4 border-l-2 border-gray-100 ml-2 pl-4">
              {itineraryDays?.map((d) => {
                const isActive = activeDay === d.day;
                return (
                  <li key={d.day} className="relative">
                    {/* Active Dot Indicator */}
                    {isActive && (
                      <div className="absolute -left-5.25 top-1.5 w-2 h-2 bg-black rounded-full"></div>
                    )}
                    <button 
                      onClick={() => scrollToDay(d.day)}
                      className={`text-left w-full transition-all duration-300 ${
                        isActive 
                        ? 'text-black font-black text-lg scale-[1.02] origin-left' 
                        : 'text-gray-400 font-bold hover:text-gray-600'
                      }`}
                    >
                      Day {d.day}: <span className={`block mt-0.5 ${isActive ? 'text-sm font-bold text-gray-600' : 'text-xs font-medium'}`}>{d.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        
        <div className="flex-1 w-full min-w-0">
          {itineraryDays?.map((dayObj, dayIndex) => (
            <div key={dayObj.day} id={`day-${dayObj.day}`} className="mb-10 md:mb-12 scroll-mt-24">
              
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-black text-white rounded-full flex shrink-0 items-center justify-center font-black text-lg md:text-xl">
                  {dayObj.day}
                </div>
                <h2 className="text-2xl md:text-3xl font-black uppercase text-gray-900 wrap-break-word">{dayObj.title}</h2>
              </div>

              <div className="space-y-3 md:space-y-4">
                {dayObj.activities?.map((act, actIndex) => (
                  <div 
                    key={`${dayObj.day}-${actIndex}`}
                    draggable
                    onDragStart={(e) => dragStart(e, dayIndex, actIndex)}
                    onDragEnter={(e) => dragEnter(e, dayIndex, actIndex)}
                    onDragEnd={drop}
                    onDragOver={(e) => e.preventDefault()}
                    className="cursor-move"
                  >
                    <ActivityCard 
                      activity={act} 
                      onRemove={() => handleRemoveActivity(dayIndex, actIndex)} 
                    />
                  </div>
                ))}
                
            
                {dayObj.activities?.length === 0 && (
                  <div 
                    onDragEnter={(e) => dragEnter(e, dayIndex, 0)}
                    onDragOver={(e) => e.preventDefault()}
                    className="text-center p-6 md:p-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 transition-colors hover:border-gray-400"
                  >
                    <p className="text-xs md:text-sm text-gray-400 font-medium">No activities for this day. Drag items here!</p>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>

      
        <div className="w-full lg:w-80 shrink-0 space-y-6">
          
          <div className="sticky top-10 space-y-6">
          
            {budgetBreakdown && (
              <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Estimated Cost</h3>
                <div className="space-y-3">
                  <div className="flex justify-between font-medium text-sm">
                    <span className="text-gray-500">Flights</span>
                    <span>₹{budgetBreakdown.flights?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium text-sm">
                    <span className="text-gray-500">Hotel</span>
                    <span>₹{budgetBreakdown.hotel?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium text-sm">
                    <span className="text-gray-500">Food</span>
                    <span>₹{budgetBreakdown.food?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium text-sm">
                    <span className="text-gray-500">Transport</span>
                    <span>₹{budgetBreakdown.transport?.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-medium text-sm">
                    <span className="text-gray-500">Activities</span>
                    <span>₹{budgetBreakdown.activities?.toLocaleString()}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-100 flex justify-between font-black text-base md:text-lg">
                    <span>Total</span>
                    <span className="text-orange-500">
                      ₹{Object.values(budgetBreakdown).reduce((a, b) => a + (Number(b) || 0), 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}

           
            {packing && packing.length > 0 && (
              <div className="bg-white p-5 md:p-6 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Pack Your Bags</h3>
                <ul className="space-y-2">
                  {packing.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs md:text-sm font-medium text-gray-700">
                      <div className="w-4 h-4 rounded border border-gray-300 flex items-center justify-center text-transparent hover:text-green-500 hover:border-green-500 cursor-pointer transition-colors shrink-0">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="truncate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}