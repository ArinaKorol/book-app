// import { useState } from "react";
import { useModal } from "../context";
export function Filters() {
    const { openModal } = useModal();

    return <>
        <section className="filter-section">
            <div className="filter-tabs">
                <button className="tab active">All Books</button>
                <button className="tab">Your Books</button>
                <button className="tab">Favourite</button>
            </div>
            <button onClick={openModal}>Create New Book</button>
        </section>
        </>
}