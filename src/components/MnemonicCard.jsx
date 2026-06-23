export default function MnemonicCard({ letter, romanization, soundHint, image, story }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 my-3">
      <div className="flex items-center gap-4 mb-3">
        <span className="korean text-6xl font-bold text-zinc-900 leading-none">{letter}</span>
        <div>
          <div className="text-sm font-mono font-semibold text-sky-700">{romanization}</div>
          <div className="text-xs text-zinc-500 mt-0.5">{soundHint}</div>
        </div>
        <span className="ml-auto text-4xl">{image}</span>
      </div>
      <p className="text-sm text-zinc-700 italic leading-relaxed">{story}</p>
    </div>
  )
}
