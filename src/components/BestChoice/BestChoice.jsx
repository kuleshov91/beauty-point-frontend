import './BestChoice.css'
import MasterPage from "../MasterPage/MasterPage"
import {useEffect, useRef, useState} from 'react'
import { fetchMasters } from '../../service/FetchMaster'

export default function BestChoice() {
    const carousel = useRef(null);
    const card = useRef(null);
    const [masters, setMasters] = useState([]);
    const [loading, setLoading] = useState(false);

    async function fetchData() {
        const responseJson = await fetchMasters();
        setMasters(responseJson);
        setLoading(true)
    }

    useEffect( () => {

        fetchData();

        const arrowButtons = document.querySelectorAll(".wrapper i");
        const firstCardWidth = card.current?.offsetWidth;
        const carouselChildrens = [...carousel.current.children];
        
        let isDragging = false, startX, startScrollLeft;
        let cardPerView = Math.round(carousel.current.offsetWidth / firstCardWidth);

        carouselChildrens.slice(-cardPerView).reverse().forEach(card => {
            carousel.current.insertAdjacentHTML("afterbegin", card.outerHTML);
        });

        carouselChildrens.slice(0, cardPerView).forEach(card => {
            carousel.current.insertAdjacentHTML("beforeend", card.outerHTML);
        });

        arrowButtons.forEach(button => {
            button.addEventListener("click", () => {
                carousel.current.scrollLeft += button.id === "left" ? -firstCardWidth : firstCardWidth;
            });
        });

        const dragStart = (e) => {
            isDragging = true;
            carousel.current.classList.add("dragging");
            startX = e.pageX;
            startScrollLeft = carousel.current.scrollLeft;
        }

         const dragging = (e) => {
            if(!isDragging) return;
            carousel.current.scrollLeft = startScrollLeft - (e.pageX - startX);
        }

        const dragStop = () => {
            setTimeout(() => {
                isDragging = false;
              }, 150);
            carousel.current?.classList.remove("dragging");
        }

        const infiniteScroll = () => {
            if(carousel.current.scrollLeft === 20) {
                carousel.current.classList.add("no-transition");
                carousel.current.scrollLeft = carousel.current.scrollWidth - (2 * carousel.current.offsetWidth);
                carousel.current.classList.remove("no-transition");
            } else if(Math.ceil(carousel.current.scrollLeft) + 1 === carousel.current.scrollWidth - carousel.current.offsetWidth) {
                carousel.current.classList.add("no-transition");
                carousel.current.scrollLeft = carousel.current.offsetWidth;
                carousel.current.classList.remove("no-transition");
            }
        }
        
        carousel.current.addEventListener("mousedown", dragStart);
        carousel.current.addEventListener("mousemove", dragging);
        document.addEventListener("mouseup", dragStop);
        carousel.current.addEventListener("scroll", infiniteScroll);
    }, [loading]);

    return (
        <div id="bestChoice">
            <div className="wrapper">
                <i id="left" className="fa-solid fa-angle-left"></i>
                <ul className="carousel" ref={carousel} >
                    {masters.map((master) => {
                            return <li className="card" key={master.name} ref={card}><MasterPage {...master}/></li>;
                        })}
                </ul>
                <i id="right" className="fa-solid fa-angle-right" ></i>
            </div>
        </div>
    )
}

