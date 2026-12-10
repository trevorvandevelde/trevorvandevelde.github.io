import React, { useCallback, useLayoutEffect, useRef, useState } from "react";
import cockpitImage from "./pictures/cockpit/MUTEK27_Jenn Mong-Trevor Van de Velde_Bruno Aïello-Destombes_DSC02823.jpg";
import confluenceImage from "./pictures/news/confluences.jpg";
import thinedgeImage from "./pictures/news/thinedge_2023.jpg";
import tpiccImage from "./pictures/news/marionette.jpg"
import ilshinImage from "./pictures/news/ilshin_tpicc.jpg";
import mutekImage from "./pictures/news/mutek2026PLAY.jpeg";
import reconfigureImage from "./pictures/news/reconfigure_code.jpg";
import lulImage from "./pictures/news/lineuponline.jpg";
import takImage from "./pictures/news/TAK+Zeena.jpg";
import sssnakesss from "./pictures/news/sssnakesss.webp";
import locus from "./pictures/news/locus.jpg";
import floatingOpera from "./pictures/news/floatingOpera.jpg";
import hackingGrains from "./pictures/news/hackingGrainsPoster.jpg";
import dnma from "./pictures/news/dnma26.jpg";
import "./css/news.css";

function NewsItem({ url, image, children }) {
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const [imageWidth, setImageWidth] = useState(null);
    const itemRef = useRef(null);
    const previewRef = useRef(null);
    const hasLink = Boolean(url && url.trim() && url.trim() !== "/");
    const hasImage = Boolean(image && image.src);
    const isOpen = (hasImage || hasLink) && (hovered || focused);

    const updatePosition = useCallback(() => {
        const item = itemRef.current.getBoundingClientRect();
        const preview = previewRef.current.getBoundingClientRect();
        const top = item.bottom + preview.height <= window.innerHeight
            ? item.bottom
            : Math.max(0, item.top - preview.height);
        const key = image ? url + image.src : "";
        const alignment = [...key].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 0) % 3;
        const desiredLeft = item.left + (item.width - preview.width) * alignment / 2;
        const left = Math.max(0, Math.min(desiredLeft, window.innerWidth - preview.width));
        setPosition({ top, left });
    }, [image, url]);

    useLayoutEffect(() => {
        if (!isOpen) return;

        updatePosition();
        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);
        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [isOpen, updatePosition, imageWidth]);

    return (
        <div
            className="news-item"
            ref={itemRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
        >
            <p>
                {hasLink ? (
                    <a href={url} target="_blank" rel="noopener noreferrer">{children}</a>
                ) : (
                    <span className="news-text" tabIndex={hasImage ? 0 : undefined}>{children}</span>
                )}
            </p>
            {isOpen && (hasImage ? (
                <img
                    ref={previewRef}
                    style={{ ...position, width: imageWidth || undefined }}
                    className="news-preview news-preview-image"
                    src={image.src}
                    alt={image.alt}
                    onLoad={(event) => {
                        const { naturalWidth, naturalHeight } = event.currentTarget;
                        if (naturalWidth && naturalHeight) {
                            setImageWidth(Math.min(320, 260 * naturalWidth / naturalHeight));
                        } else {
                            updatePosition();
                        }
                    }}
                />
            ) : (
                <div ref={previewRef} style={position} className="news-preview">
                    <iframe title="Event website preview" src={url} />
                </div>
            ))}
        </div>
    );
}

export default function News() {
    return (
        <div>
            <NewsItem url="https://codesdacces.org/en/event/reconfigure/" image={{ src: reconfigureImage, alt: "COCKPIT performance" }}>2026/10/27: Code D'access "RE:CONFIGURÉ" — Montreal, Canada</NewsItem>
            <NewsItem url="https://montreal.mutek.org/en/shows/2026/play-2" image={{ src: mutekImage, alt: "COCKPIT performance" }}>2026/08/30: MUTEK 2026 — Montreal, Canada</NewsItem>
            <NewsItem url="https://www.klook.com/en-HK/event-detail/101030590-2026-hk-premiere-concert/" image={{ src: tpiccImage, alt: "MARIONETTES performance" }}>2026/03/21: East Kowloon Art Center "Toolbox International Composers Collaborative" — Hong Kong</NewsItem>
            <NewsItem url="https://rudemechs.com/gig/lul_2026_0106/" image={{ src: lulImage, alt: "Line Upon Line Winter Festival performance" }}>2026/01/12: Line Upon Line Winter Festival — Austin, Texas</NewsItem>
            <NewsItem url="http://ilshinhall.com/gnuboard5/bbs/board.php?bo_table=sub201&wr_id=2220&device=pc&ckattempt=1" image={{ src: ilshinImage, alt: "Ilshin Hall performance" }}>2025/11/28: Toolbox International Composers Collaborative — Seoul, Korea</NewsItem>
            <NewsItem url="https://www.instagram.com/floating.opera/"image={{src:floatingOpera}}>2025/10/28: Floating Opera "I have no mouth and I must scream"  — Montreal, CA</NewsItem>
            <NewsItem url="/" image={{ src: confluenceImage}}>2025/10/23: CONFLUENCES <em>SUPERLUBRICITY</em>  — Baltimore, MD</NewsItem>
            <NewsItem url="https://www.cprnyc.org/events/tak-ensemble-plays-nyu-composers" image={{src: takImage, alt: "Tak Ensemble performance"}}>2025/04/11: Center for Performance Research w/ Tak Ensemble — New York City, NY</NewsItem>
            <NewsItem url="https://www.newmuseum.org/event/sssnakesss-a-lunar-new-year-celebration-and-mahjong-tournament/" image={{ src: sssnakesss, alt: "SSSNAKESSS performance" }}>2025/01/31: SSSNAKESSS x A+A+A x NewINC  — New York City, NY</NewsItem>
            <NewsItem url="https://www.newmuseum.org/event/open-studios-new-inc-workshares/">2025/11/21: Center for Performance Research — New York City, NY</NewsItem>
            <NewsItem url="https://www.danishnewmusicacademy.org/" image={{ src: dnma, alt: "Danish New Music Academy performance" }}>2024/06/11:  Danish New Music Academy w/ Aksiom Ensemble— Aarhus, Denmark</NewsItem>
            <NewsItem url="/" image={{ src: locus, alt: "Locus Ensemble performance" }}>2024/05/15: Locus Collective "Crossbreed" w/ Dorothy Carlos — Chicago, IL</NewsItem>
            <NewsItem url="https://tiltbrass.org/events/240427_nyu-lopez-van_de_velde_dimenna/">2024/05/05: Dimenna Center w/ Tilt Brass — New York City, NY</NewsItem>
            <NewsItem url="https://mnminews.missouri.edu/2023/08/premieres-of-works-by-resident-and-guest-composers-among-the-highlights-of-the-2023-mizzou-international-composers-festival/">2023/07/29: Mizzou New Music Festival w/ Alarm Will Sound— Columbia, MO</NewsItem>
            <NewsItem url="/">2023/04/30: NYU Waverly Labs w/ Bergamot Quartet — New York City, NY</NewsItem>
            <NewsItem url="/">2023/04/28: Tyler Smith performs <em>Singing</em> at Oberlin College — Oberlin, OH</NewsItem>
            <NewsItem url="/" image={{ src: thinedgeImage, alt: "Thin Edge New Music Collective performance"}}>2023/02/24: Thin Edge New Music Collective — Toronto, Canada</NewsItem>
            <NewsItem url="https://cambridgesciencefestival.org/">2022/10/08: MIT Museum, Cambridge Science Festival — Cambridge, MA</NewsItem>
            <NewsItem url="/">2022/06/25: Yarn/Wire Institute The Dimenna Center — New York City, NY</NewsItem>
            <NewsItem url="https://trevorvandevel.de/projects/hacking-grains" image={{ src: hackingGrains, alt: "Hacking Grains performance" }}>2022/04/30: Chromic Duo premieres <em>Hacking Grains</em> at Dartmouth College — Hanover, NH</NewsItem>
        </div>
    );
}
