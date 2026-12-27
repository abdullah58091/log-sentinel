import { useEffect, useRef } from 'react'

function InteractiveBackground() {

    const canvasRef = useRef(null)

    useEffect(() => {

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        let animationFrameId
        let width = 0
        let height = 0
        let time = 0
        let particles = []

        const resizeCanvas = () => {

            const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

            width = window.innerWidth
            height = window.innerHeight

            canvas.width = width * dpr
            canvas.height = height * dpr

            canvas.style.width = `${width}px`
            canvas.style.height = `${height}px`

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

            particles = []

            const count = Math.min(
                Math.floor((width * height) / 9000),
                180
            )

            for (let i = 0; i < count; i++) {

                particles.push({

                    x: Math.random() * width,
                    y: Math.random() * height * 0.65,

                    size: Math.random() * 1.5 + 0.5,

                    opacity: Math.random() * 0.35 + 0.08,

                    speed: Math.random() * 0.15 + 0.03,

                })

            }

        }


        // Background Gradient
        const drawBackground = () => {

            const gradient = ctx.createLinearGradient(
                0,
                0,
                0,
                height
            )

            gradient.addColorStop(0, '#001a16')
            gradient.addColorStop(0.55, '#00130f')
            gradient.addColorStop(1, '#000a09')

            ctx.fillStyle = gradient

            ctx.fillRect(0, 0, width, height)

            // Top Green Glow
            const glow = ctx.createRadialGradient(
                width / 2,
                height * 0.15,
                0,
                width / 2,
                height * 0.15,
                width * 0.65
            )

            glow.addColorStop(0, 'rgba(0, 120, 95, 0.12)')
            glow.addColorStop(1, 'rgba(0, 0, 0, 0)')

            ctx.fillStyle = glow

            ctx.fillRect(0, 0, width, height)

        }


        // Background Dots
        const drawParticles = () => {

            particles.forEach((particle) => {

                particle.y += particle.speed

                if (particle.y > height * 0.75) {
                    particle.y = 0
                }

                ctx.beginPath()

                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                )

                ctx.fillStyle = `rgba(120, 210, 190, ${particle.opacity})`

                ctx.fill()

            })

        }


        // Wireframe Wave
        const drawWave = (offset, amplitude, frequency, opacity) => {

            const rows = 13
            const columns = 65

            const startY = height * 0.68

            ctx.lineWidth = 0.7

            ctx.strokeStyle = `rgba(120, 175, 170, ${opacity})`

            const points = []

            for (let row = 0; row < rows; row++) {

                const rowPoints = []

                for (let col = 0; col <= columns; col++) {

                    const x = (col / columns) * width

                    const normalizedX = (x / width) * 2 - 1

                    const distance = row / rows

                    const wave =

                        Math.sin(
                            normalizedX * frequency +
                            time * 0.0005 +
                            offset
                        ) * amplitude * (0.3 + distance)

                        +

                        Math.cos(
                            normalizedX * 4 +
                            time * 0.0003
                        ) * amplitude * 0.18

                    const y =

                        startY +
                        distance * height * 0.3 +
                        wave * (0.4 + distance)

                    rowPoints.push({ x, y })

                }

                points.push(rowPoints)

            }


            // Horizontal Lines
            points.forEach((row) => {

                ctx.beginPath()

                row.forEach((point, index) => {

                    if (index === 0) {
                        ctx.moveTo(point.x, point.y)
                    } else {
                        ctx.lineTo(point.x, point.y)
                    }

                })

                ctx.stroke()

            })


            // Vertical Lines
            for (let col = 0; col <= columns; col += 2) {

                ctx.beginPath()

                points.forEach((row, rowIndex) => {

                    const point = row[col]

                    if (rowIndex === 0) {
                        ctx.moveTo(point.x, point.y)
                    } else {
                        ctx.lineTo(point.x, point.y)
                    }

                })

                ctx.stroke()

            }

        }


        // Animation Loop
        const animate = () => {

            time++

            drawBackground()

            drawParticles()

            drawWave(
                0,
                95,
                5,
                0.17
            )

            drawWave(
                2,
                70,
                7,
                0.10
            )

            animationFrameId = requestAnimationFrame(animate)

        }


        resizeCanvas()

        animate()

        window.addEventListener('resize', resizeCanvas)

        return () => {

            cancelAnimationFrame(animationFrameId)

            window.removeEventListener(
                'resize',
                resizeCanvas
            )

        }

    }, [])


    return (

        <canvas
            ref={canvasRef}
            className="login-background-canvas"
            aria-hidden="true"
        />

    )

}

export default InteractiveBackground