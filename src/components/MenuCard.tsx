interface MenuCardProps {
  name: string;
  description: string;
  prices?: {
    regular: number;
    medium: number;
    large: number;
  };
  price?: number;
  image?: string;
  portionPrices?: {
    half: number;
    full: number;
  };
  piecePrices?: {
    small: { pieces: number; price: number };
    large: { pieces: number; price: number };
  };
}

export default function MenuCard({ name, description, prices, price, image, portionPrices, piecePrices }: MenuCardProps) {
  // Function to get the correct image path for Vite public folder
  const getImagePath = (imagePath: string) => {
    if (!imagePath) return null;
    // Convert ./assets/Images/ to /assets/Images/ for public folder access
    return imagePath.replace('./assets/', '/assets/');
  };

  const imageSrc = image ? getImagePath(image) : null;

  return (
    <div className="group relative bg-slate-800/40 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 hover:border-white/40 hover:scale-105" style={{
      background: 'linear-gradient(135deg, rgba(71, 85, 105, 0.4) 0%, rgba(51, 65, 85, 0.6) 100%)'
    }}>
      
      {imageSrc && (
        <div className="relative h-48 overflow-hidden bg-slate-700/50">
          <img
            src={imageSrc}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 opacity-90"
            onError={(e) => {
              // Fallback to a placeholder if image fails to load
              e.currentTarget.src = 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=400&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      )}

      <div className="absolute top-3 right-3 opacity-40 group-hover:opacity-70 transition-opacity">
        <span className="text-white text-lg">🍕</span>
      </div>

      <div className="p-5 space-y-3">
        <div className="flex justify-between items-start gap-3">
          <h3 className="text-lg font-serif font-bold text-white leading-tight flex-1" style={{
            fontFamily: 'Georgia, serif',
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
          }}>
            {name}
          </h3>
          {price && (
            <span className="text-xl font-serif font-bold text-yellow-300 whitespace-nowrap" style={{
              fontFamily: 'Georgia, serif',
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
            }}>
              ₹{price}
            </span>
          )}
        </div>

        <p className="text-sm text-white/80 leading-relaxed font-serif" style={{fontFamily: 'Georgia, serif'}}>
          {description}
        </p>

        {prices && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="text-center bg-slate-700/50 rounded-lg p-2 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>Regular</div>
              <div className="text-sm font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{prices.regular}</div>
            </div>
            <div className="text-center bg-slate-700/50 rounded-lg p-2 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>Medium</div>
              <div className="text-sm font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{prices.medium}</div>
            </div>
            <div className="text-center bg-slate-700/50 rounded-lg p-2 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>Large</div>
              <div className="text-sm font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{prices.large}</div>
            </div>
          </div>
        )}

        {portionPrices && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="text-center bg-slate-700/50 rounded-lg p-3 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>Half</div>
              <div className="text-lg font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{portionPrices.half}</div>
            </div>
            <div className="text-center bg-slate-700/50 rounded-lg p-3 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>Full</div>
              <div className="text-lg font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{portionPrices.full}</div>
            </div>
          </div>
        )}

        {piecePrices && (
          <div className="grid grid-cols-2 gap-3 mt-3">
            <div className="text-center bg-slate-700/50 rounded-lg p-3 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>{piecePrices.small.pieces} pcs</div>
              <div className="text-lg font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{piecePrices.small.price}</div>
            </div>
            <div className="text-center bg-slate-700/50 rounded-lg p-3 border border-white/10">
              <div className="text-xs font-serif font-semibold text-white/90 mb-1" style={{fontFamily: 'Georgia, serif'}}>{piecePrices.large.pieces} pcs</div>
              <div className="text-lg font-serif font-bold text-yellow-300" style={{fontFamily: 'Georgia, serif'}}>₹{piecePrices.large.price}</div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-white/20 via-white/40 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </div>
  );
}