// export default function Loading() {
//     return (
//         <div className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
//             <div className="flex flex-col items-center gap-4">
//                 {/* Kenyan Flag Spinner */}
//                 <div className="relative w-24 h-24">
//                     <div className="absolute inset-0 rounded-full border-8 border-transparent animate-spin"
//                         style={{
//                             borderTopColor: '#000000',    // Black
//                             borderRightColor: '#BB0000',  // Red
//                             borderBottomColor: '#006600', // Green
//                             borderLeftColor: '#FFFFFF',   // White
//                             animationDuration: '1s'
//                         }}>
//                     </div>
//                     {/* Center shield */}
//                     <div className="absolute inset-0 flex items-center justify-center">
//                         <div className="w-8 h-10 bg-gradient-to-b from-red-600 via-black to-green-700 rounded-sm opacity-80"></div>
//                     </div>
//                 </div>
//                 <p className="text-slate-700 dark:text-slate-300 font-medium animate-pulse">Loading...</p>
//             </div>
//         </div>
//     );
// }
export default function Loading() {
    return (
        <div className="fixed inset-0 bg-transparent backdrop-blur-[2px] flex items-center justify-center z-50 pointer-events-none">
            <div className="flex flex-col items-center gap-4">
                {/* Kenyan Flag Spinner */}
                <div className="relative w-24 h-24">
                    <div
                        className="absolute inset-0 rounded-full border-8 border-transparent animate-spin"
                        style={{
                            borderTopColor: '#000000',    // Black
                            borderRightColor: '#BB0000',  // Red
                            borderBottomColor: '#006600', // Green
                            borderLeftColor: '#FFFFFF',  // White
                            animationDuration: '1s',
                        }}
                    />
                    {/* Center shield */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-10 bg-gradient-to-b from-red-600 via-black to-green-700 rounded-sm opacity-80 shadow-sm"></div>
                    </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 font-medium tracking-wide animate-pulse">
                    Loading…
                </p>
            </div>
        </div>
    );
}
