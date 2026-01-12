import { restaurantInfo, menuCategories, MenuCategory, MenuItem } from './data.js';

function App() {
  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden" style={{backgroundImage: 'radial-gradient(circle at 25% 25%, #374151 0%, #1f2937 50%, #111827 100%)'}}>
      {/* Chalkboard texture overlay */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='27' cy='27' r='1'/%3E%3Ccircle cx='47' cy='47' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      {/* Decorative chalk border elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top border */}
        <div className="absolute top-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        {/* Bottom border */}
        <div className="absolute bottom-4 left-4 right-4 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        {/* Left border */}
        <div className="hidden md:block absolute top-4 bottom-4 left-4 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
        {/* Right border */}
        <div className=" hidden md:block absolute top-4 bottom-4 right-4 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>
        
        {/* Corner decorations */}
        <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-white/30"></div>
        <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-white/30"></div>
        <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-white/30"></div>
        <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-white/30"></div>
      </div>

      <div className="relative z-10">
        <header className="text-center py-16 px-4">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/30 backdrop-blur-sm">
              <span className="text-3xl">🍕</span>
            </div>
          </div>

          <h1 className="text-6xl md:text-7xl font-serif font-bold text-white mb-6 tracking-wide" style={{
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            fontFamily: 'Georgia, serif'
          }}>
            {restaurantInfo.name}
          </h1>

          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/40"></div>
            <span className="text-yellow-300 text-2xl italic font-serif" style={{fontFamily: 'Georgia, serif'}}>menu</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/40"></div>
          </div>

          <p className="text-xl text-white/90 font-serif italic mb-3" style={{fontFamily: 'Georgia, serif'}}>
            {restaurantInfo.tagline}
          </p>

          <p className="text-sm text-white/70 max-w-md mx-auto mb-6 font-serif" style={{fontFamily: 'Georgia, serif'}}>
            {restaurantInfo.description}
          </p>

          <div className="text-white/80 text-lg font-serif" style={{fontFamily: 'Georgia, serif'}}>
            📞 73558-05216
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 pb-20">
          {menuCategories.map((category: MenuCategory, index: number) => (
            <section key={category.id} className="mb-20">
              <div className={`relative ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex flex-col lg:flex gap-8 items-center`}>
                
                {/* Category Image */}
                <div className="lg:w-1/3 w-full">
                  <div className="relative">
                    <div className="w-80 h-80 mx-auto flex items-center justify-center rounded-full overflow-hidden border-4 border-orange-500 shadow-2xl">
                      <img
                        src={category.image || 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop'}
                        alt={category.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=600&fit=crop';
                        }}
                        loading='lazy'
                      />
                    </div>
                    {/* Orange accent background */}
                    <div className="absolute -inset-4 -md:inset-20 bg-orange-500 rounded-r-full  -z-10 opacity-20"></div>
                  </div>
                </div>

                {/* Category Content */}
                <div className="lg:w-2/3 w-full">
                  {/* Category Header */}
                  <div className="mb-8">
                    <div className="inline-block bg-orange-500 text-black font-bold px-6 py-2 rounded-lg mb-4">
                      <h2 className="text-xl font-serif" style={{fontFamily: 'Georgia, serif'}}>
                        {category.name}
                      </h2>
                    </div>
                  </div>

                  {/* Menu Items List */}
                  <div className="space-y-4">
                    {category.items.map((item: MenuItem) => (
                      <div key={item.id} className="flex justify-between items-center py-2 border-b border-white/10">
                        <div className="flex-1">
                          <h3 className="text-white font-serif text-lg mb-1" style={{
                            fontFamily: 'Georgia, serif',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                          }}>
                            {item.name}
                          </h3>
                          <p className="text-white/70 text-sm font-serif" style={{fontFamily: 'Georgia, serif'}}>
                            {item.description}
                          </p>
                        </div>
                        
                        <div className="ml-6 text-right">
                          {item.price && (
                            <span className="text-yellow-300 font-serif font-bold text-xl" style={{
                              fontFamily: 'Georgia, serif',
                              textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                            }}>
                              ₹{item.price}
                            </span>
                          )}
                          
                          {item.prices && (
                            <div className="flex gap-4">
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">R</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.prices.regular}</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">M</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.prices.medium}</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">L</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.prices.large}</div>
                              </div>
                            </div>
                          )}
                          
                          {item.portionPrices && (
                            <div className="flex gap-4">
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">Half</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.portionPrices.half}</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">Full</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.portionPrices.full}</div>
                              </div>
                            </div>
                          )}
                          
                          {item.piecePrices && (
                            <div className="flex gap-4">
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">{item.piecePrices.small.pieces}pc</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.piecePrices.small.price}</div>
                              </div>
                              <div className="text-center">
                                <div className="text-xs text-white/60 font-serif">{item.piecePrices.large.pieces}pc</div>
                                <div className="text-yellow-300 font-serif font-bold">₹{item.piecePrices.large.price}</div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </main>
         <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3Ccircle cx='27' cy='27' r='1'/%3E%3Ccircle cx='47' cy='47' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
        <footer className="text-center py-8 px-4 ">
          <p className="text-white/60 text-sm font-serif" style={{fontFamily: 'Georgia, serif'}}>
            &copy; {new Date().getFullYear()} {restaurantInfo.name}. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
