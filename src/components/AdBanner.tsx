// Ad container component for Google AdSense integration

interface AdBannerProps {
    slot?: string;
    format?: 'horizontal' | 'vertical' | 'rectangle' | 'leaderboard';
    className?: string;
}

export default function AdBanner({
    slot = 'XXXXXXXXXX',
    format = 'rectangle',
    className = ''
}: AdBannerProps) {
    const formatStyles = {
        horizontal: 'h-24 w-full', // 728x90
        vertical: 'h-[600px] w-[160px]', // 160x600
        rectangle: 'h-[250px] w-[300px]', // 300x250
        leaderboard: 'h-[90px] w-full max-w-[728px]', // 728x90
    };

    return (
        <div className={`ad-container ${formatStyles[format]} ${className}`}>
            {/* 
        In production, replace this with actual AdSense code:
        
        <ins className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
        <script>
          (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
      */}
            <div className="text-center text-slate-400">
                <p className="text-xs uppercase tracking-wider mb-1">Advertisement</p>
                <p className="text-sm">Ad Space ({format})</p>
            </div>
        </div>
    );
}
