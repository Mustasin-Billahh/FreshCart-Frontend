import React from "react";
import {
    Truck,
    Leaf,
    ShieldCheck,
    Star,
} from "lucide-react";

const WhyChooseUs = () => {
    const features = [
        {
            id: 1,
            icon: Truck,
            title: "Fast Delivery",
            description:
                "Get your groceries delivered quickly and safely right to your doorstep.",
        },
        {
            id: 2,
            icon: Leaf,
            title: "Fresh Products",
            description:
                "We offer quality fruits, vegetables, and groceries selected for freshness.",
        },
        {
            id: 3,
            icon: ShieldCheck,
            title: "Secure Payment",
            description:
                "Shop with confidence using a secure and reliable checkout experience.",
        },
        {
            id: 4,
            icon: Star,
            title: "Trusted Service",
            description:
                "A simple and reliable shopping experience designed around your needs.",
        },
    ];

    return (
        <section className="bg-gray-50 border-y border-gray-100">
            <div className="container mx-auto px-4 py-16 md:py-20">

                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <span className="inline-block text-sm font-bold text-green-600 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full mb-4">
                        Why FreshCart?
                    </span>

                    <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                        Everything You Need,
                        <span className="text-green-600"> Delivered Fresh</span>
                    </h2>

                    <p className="text-gray-500 text-base md:text-lg leading-relaxed">
                        From fresh groceries to a smooth checkout experience,
                        FreshCart makes everyday shopping simple, convenient,
                        and reliable.
                    </p>

                    <div className="w-16 h-1 bg-orange-500 rounded-full mx-auto mt-6"></div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.id}
                                className="group bg-white border border-gray-100 rounded-2xl p-6 md:p-7 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                            >
                                {/* Icon */}
                                <div className="w-14 h-14 mx-auto mb-5 flex items-center justify-center rounded-2xl bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                                    <Icon
                                        size={28}
                                        strokeWidth={1.8}
                                    />
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>

                                {/* Description */}
                                <p className="text-sm text-gray-500 leading-6">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Trust Message */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <ShieldCheck size={17} className="text-green-600" />
                        <span>Quality products</span>
                    </div>

                    <span className="hidden sm:block text-gray-300">•</span>

                    <div className="flex items-center gap-1.5">
                        <Truck size={17} className="text-green-600" />
                        <span>Reliable delivery</span>
                    </div>

                    <span className="hidden sm:block text-gray-300">•</span>

                    <div className="flex items-center gap-1.5">
                        <Star size={17} className="text-green-600" />
                        <span>Customer focused</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;