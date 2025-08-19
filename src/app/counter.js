"use client"

import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div>
            <p>Số điểm: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Tăng số điểm
            </button>
        </div>
    )
}