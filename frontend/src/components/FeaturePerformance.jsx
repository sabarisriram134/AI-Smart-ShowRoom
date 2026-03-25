import React from 'react';
import { Wind, Droplets, Layers, Zap } from 'lucide-react';
import { usePOMAReveal, usePOMAStagger } from '../poma/hooks';

const MetricCard = React.forwardRef(({ icon: Icon, title, value, unit, description }, ref) => (
    <div ref={ref} className="metric-card glass-card relative group overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent group-hover:from-primary/20 transition-all duration-500" />
        <div className="relative z-10 flex flex-col items-center text-center p-4">
            <div className="mb-4 p-3 rounded-full bg-white/5 border border-white/10 group-hover:border-primary/50 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all duration-300">
                <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-gray-400 text-sm uppercase tracking-wider font-semibold mb-2">{title}</h3>
            <div className="flex items-baseline gap-1 my-2">
                <span className="text-3xl lg:text-4xl font-bold text-white font-heading">{value}</span>
                <span className="text-xs text-gray-400 font-medium">{unit}</span>
            </div>
            <p className="text-sm text-gray-500 mt-2 border-t border-white/5 pt-2 w-full">{description}</p>
        </div>
        {/* Animated border gradient */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary via-accent to-secondary group-hover:w-full transition-all duration-700 ease-out" />
    </div>
));

MetricCard.displayName = 'MetricCard';

const FeaturePerformance = () => {
    // POMA: Header scroll-reveal
    const { ref: headerRef } = usePOMAReveal({ intent: 'REVEAL', distance: 20 });

    // POMA: Metric cards scroll-triggered stagger
    const { setRef: setCardRef } = usePOMAStagger(4, {
        intent: 'SCALE_IN',
        staggerMs: 120,
        scrollTriggered: true,
        distance: 16,
    });

    const metrics = [
        {
            icon: Droplets,
            title: "Moisture Barrier",
            value: "< 0.3",
            unit: "g/m²/day",
            description: "Water Vapor Transmission Rate at 38°C, 90% RH"
        },
        {
            icon: Wind,
            title: "Oxygen Barrier",
            value: "< 1",
            unit: "cc/m²/day",
            description: "Oxygen Transmission Rate at 23°C, 50% RH"
        },
        {
            icon: Layers,
            title: "Precision Thickness",
            value: "> 1000x",
            unit: "Thinner",
            description: "Nanocoating thickness compared to a human hair"
        },
        {
            icon: Zap,
            title: "Application Speed",
            value: "100-300",
            unit: "m/min",
            description: "High-speed industrial coating capability"
        }
    ];

    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 z-10 relative">
                <div ref={headerRef} className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 font-heading">
                        Feature Performance
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
                    <p className="text-gray-400 text-lg">
                        Engineered for superior protection with molecular-level precision and industrial-grade throughput.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((metric, index) => (
                        <MetricCard key={index} ref={setCardRef(index)} {...metric} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturePerformance;
