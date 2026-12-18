import { gifs } from './gif-list'
import './DisplayGallery.css'

function CursorExperiment() {
  return (
    <div className="cursor-experiment">
      <p className="cursor-experiment-text">
        テキストカーソルにgifを表示する試みをしている
      </p>
      <video
        className="cursor-experiment-video"
        src="/video/text-cursor-gif.mp4"
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
      />
    </div>
  )
}

export default function DisplayGallery() {
  const leftCount = Math.ceil(gifs.length / 2)
  const leftGifs = gifs.slice(0, leftCount)
  const rightGifs = gifs.slice(leftCount)

  return (
    <div className="display-gallery">
      <div className="desktop-layout">
        <div className="gif-column">
          {leftGifs.map((name, idx) => (
            <div key={name} className="cell" data-index={idx}>
              <div className="media-wrap">
                <img src={`/gif/${name}`} alt={name} className="gif" />
              </div>
            </div>
          ))}
        </div>

        <div className="cursor-lab">
          <h2 className="cursor-lab-title">そぽカーソルおためしエリア</h2>

          <CursorExperiment />

          <div className="cursor-item">
            <div className="cursor-item-head">
              <img
                src="/cursor_by_nukanoto/pointer.png"
                alt="grabable cursor sample"
                className="cursor-sample"
              />
              <span>grabable</span>
            </div>
            <div className="cursor-test-area cursor-grabable">ここでためせます</div>
          </div>

          <div className="cursor-item">
            <div className="cursor-item-head">
              <img
                src="/cursor_by_nukanoto/row-resize.png"
                alt="row resize cursor sample"
                className="cursor-sample"
              />
              <span>たて resize</span>
            </div>
            <div className="cursor-test-area cursor-row-resize">ここでためせます</div>
          </div>

          <div className="cursor-item">
            <div className="cursor-item-head">
              <img
                src="/cursor_by_nukanoto/col-resize.png"
                alt="column resize cursor sample"
                className="cursor-sample"
              />
              <span>よこ resize</span>
            </div>
            <div className="cursor-test-area cursor-col-resize">ここでためせます</div>
          </div>

          <div className="cursor-item">
            <div className="cursor-item-head">
              <img
                src="/cursor_by_nukanoto/not-allowed.png"
                alt="forbidden cursor sample"
                className="cursor-sample"
              />
              <span>forbidden</span>
            </div>
            <div className="cursor-test-area cursor-forbidden">ここでためせます</div>
          </div>
        </div>

        <div className="gif-column">
          {rightGifs.map((name, idx) => (
            <div key={name} className="cell" data-index={idx + 2}>
              <div className="media-wrap">
                <img src={`/gif/${name}`} alt={name} className="gif" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mobile-layout">
        {gifs.map((name, idx) => (
          <div key={name} className="cell" data-index={idx}>
            <div className="media-wrap">
              <img src={`/gif/${name}`} alt={name} className="gif" />
            </div>
          </div>
        ))}
        <CursorExperiment />
      </div>
    </div>
  )
}
