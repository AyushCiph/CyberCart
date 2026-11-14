import { PlayWinCampaign } from '../../types/admin';
import { StatusIndicator } from '../StatusIndicator';

interface PlayWinViewProps {
  campaigns: PlayWinCampaign[];
  onToggleCampaign: (id: string) => void;
  onAdjustPoints: (id: string, delta: number) => void;
}

export function PlayWinView({
  campaigns,
  onToggleCampaign,
  onAdjustPoints,
}: PlayWinViewProps) {
  const totalRedemptions = campaigns.reduce((sum, c) => sum + c.redemptions, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-50">
            Play & Win Engagement
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Configure mini-games, points earned per play, winning coupons, and reward redemption thresholds.
          </p>
        </div>
        <p className="font-mono text-xs text-slate-300">
          Total Reward Redemptions: {totalRedemptions.toLocaleString()}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {campaigns.map((game) => (
          <article key={game.id} className="glass-panel rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-xs text-slate-400">{game.id}</span>
                {game.active ? (
                  <StatusIndicator label="Live" tone="success" icon="check" />
                ) : (
                  <StatusIndicator label="Paused" tone="neutral" icon="clock" />
                )}
              </div>
              <h3 className="text-lg font-semibold text-slate-100">{game.gameName}</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{game.mechanic}</p>

              <div className="mt-5 pt-4 border-t border-white/[0.08] space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Reward Tier</span>
                  <span className="font-medium text-slate-100">{game.rewardTier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Points Per Play</span>
                  <span className="font-mono text-sky-400">+{game.pointsPerPlay} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Redemption Cost</span>
                  <span className="font-mono text-slate-200">{game.pointsToRedeem} pts</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Completed Redemptions</span>
                  <span className="font-mono text-slate-200">{game.redemptions}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.08]">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onAdjustPoints(game.id, -5)}
                  aria-label={`Decrease points per play for ${game.gameName}`}
                  className="min-w-[34px] min-h-[34px] rounded-lg border border-white/10 hover:bg-white/[0.08] font-mono text-xs text-slate-300"
                >
                  -5
                </button>
                <button
                  type="button"
                  onClick={() => onAdjustPoints(game.id, 5)}
                  aria-label={`Increase points per play for ${game.gameName}`}
                  className="min-w-[34px] min-h-[34px] rounded-lg border border-white/10 hover:bg-white/[0.08] font-mono text-xs text-slate-200"
                >
                  +5
                </button>
              </div>
              <button
                type="button"
                onClick={() => onToggleCampaign(game.id)}
                className="min-h-[34px] px-3.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-slate-100 transition-colors"
              >
                {game.active ? 'Pause Game' : 'Activate'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
