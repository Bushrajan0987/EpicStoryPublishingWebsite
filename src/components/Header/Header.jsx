import { COLORS } from '../../utils/colors'

const Header = ({ topLine, first_text, second_text, desc }) => {
    return (
        <section className="relative py-10 sm:py-10 bg-[#F9FAFB] overflow-hidden border-b border-gray-100">
            <div
                className="animated-orb absolute top-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-5"
                style={{ backgroundColor: COLORS.primary }}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-4xl mx-auto">

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black  leading-tight">
                        {first_text} <span style={{ color: COLORS.primary }}>{second_text}</span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed mb-8">
                        {desc}
                    </p>
                </div>
            </div>
        </section>
    )
}

export default Header
