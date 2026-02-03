"use client";

import { useMemo, useRef, useState } from "react";

const IMAGE_SET = [
  {
    id: "image-1",
    title: "Aurora Ridge",
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "image-2",
    title: "Sierra Pines",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "image-3",
    title: "Oceanic Glow",
    src: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "image-4",
    title: "Golden Canyon",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"
  }
];

export default function HomePage() {
  const [trashed, setTrashed] = useState(false);
  const [transforms, setTransforms] = useState({});
  const [isTrashing, setIsTrashing] = useState(false);

  const cardRefs = useRef([]);
  const trashRef = useRef(null);

  const gridItems = useMemo(() => IMAGE_SET, []);

  const initiateTrash = () => {
    if (isTrashing) return;
    const trashRect = trashRef.current?.getBoundingClientRect();
    if (!trashRect) return;

    const computedTransforms = {};

    cardRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const rect = ref.getBoundingClientRect();
      const translateX =
        trashRect.left + trashRect.width / 2 - (rect.left + rect.width / 2);
      const translateY =
        trashRect.top + trashRect.height / 2 - (rect.top + rect.height / 2);

      computedTransforms[gridItems[index].id] = {
        x: translateX,
        y: translateY,
        delay: index * 0.08
      };
    });

    setTransforms(computedTransforms);
    setIsTrashing(true);

    window.setTimeout(() => {
      setTrashed(true);
    }, 1100);
  };

  const resetGrid = () => {
    setTrashed(false);
    setTransforms({});
    setIsTrashing(false);
  };

  return (
    <main className="page">
      <div className="stack">
        <header className="header">
          <h1>Gallery Bin</h1>
          <p>
            Tap the trash button to send the images flying with a Finder-inspired
            flourish.
          </p>
        </header>

        <div className="workspace">
          <section className="grid">
            {gridItems.map((item, index) => {
              const animation = transforms[item.id];
              const isRemoved = trashed;

              return (
                <figure
                  key={item.id}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={[
                    "cell",
                    isTrashing ? "cell--animating" : "",
                    isRemoved ? "cell--hidden" : ""
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={
                    animation
                      ? {
                          "--tx": `${animation.x}px`,
                          "--ty": `${animation.y}px`,
                          "--delay": `${animation.delay}s`
                        }
                      : undefined
                  }
                >
                  <img src={item.src} alt={item.title} />
                  <figcaption>{item.title}</figcaption>
                </figure>
              );
            })}
          </section>

          <aside className="actions">
            {!trashed ? (
              <button
                className="action-btn"
                onClick={initiateTrash}
                disabled={isTrashing}
              >
                <span aria-hidden="true">🗑️</span> Trash Images
              </button>
            ) : (
              <button className="action-btn action-btn--ghost" onClick={resetGrid}>
                Restore Images
              </button>
            )}

            <div
              ref={trashRef}
              className={[
                "trash",
                isTrashing && !trashed ? "trash--incoming" : "",
                trashed ? "trash--filled" : ""
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="trash__lid" />
              <div className="trash__body" />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
