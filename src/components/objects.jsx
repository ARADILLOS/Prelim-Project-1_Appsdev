import ProductCard from "./ProductCard";

export default function Objects() {

        const products = [
                    {   
                        id: 1,
                        name: 'Yamaha R6',
                        description: 'The Yamaha YZF-R6 is a legendary middleweight supersport motorcycle renowned for its razor-sharp handling, high-revving engine, and aggressive race-inspired design.',
                        price: 15.99,
                        image: 'yr6.jpg'
                    },
                    {
                        id: 2,
                        name: 'Yamaha YZF-R1',
                        description: 'A track-focused superbike inspired by MotoGP tech, the R1 features a high-revving crossplane inline-4 engine and advanced electronics for precise handling and performance.',
                        price: 29.99,
                        image: 'yzf_r1_14.jpg'
                    },
                    {
                        id: 3,
                        name: 'Honda CBR1000RR',
                        description: 'Renowned for its smooth power delivery and reliability, the CBR1000RR balances race-ready performance with street-friendly manners, making it a versatile liter-class superbike.',
                        price: 29.99,
                        image: 'Fireblade.jpg'
                    },
                    {
                        id: 4,
                        name: 'Suzuki GSX-R1000',
                        description: 'Known as the "Gixxer," this bike blends raw power with sharp handling, offering a lightweight chassis and strong inline-4 engine tuned for high-speed agility.',
                        price: 29.99,
                        image: 'suzuki.jpg'
                    },
                    {
                        id: 5,
                        name: 'Kawasaki Ninja ZX-10R',
                        description: 'A dominant force in World Superbike racing, the ZX-10R is equipped with race-developed technology, aggressive styling, and an engine designed for blistering performance on the track.',
                        price: 29.99,
                        image: 'kawasaki.jpg'
                    },
                    {
                        id: 6,
                        name: 'BMW S1000RR',
                        description: 'This German superbike combines cutting-edge technology, including dynamic traction control and ShiftCam variable valve timing, with extreme power and top-tier electronics.',
                        price: 29.99,
                        image: 'bmw.jpg'
                    },
                    {
                        id: 7,
                        name: 'Ducati Panigale V4',
                        description: 'An Italian masterpiece, the Panigale V4 features a MotoGP-derived V4 engine, aerodynamic design, and state-of-the-art electronics for an exhilarating, high-performance ride.',
                        price: 29.99,
                        image: 'dukati.jpg'
                    },
                    {
                        id: 8,
                        name: 'Honda Rebel 1100',
                        description: 'A modern cruiser with a powerful parallel-twin engine, the Rebel 1100 blends classic styling with advanced features like ride modes and dual-clutch transmission (DCT), offering comfort and versatility for everyday riding.',
                        price: 29.99,
                        image: 'hondarebel.jpg'
                    },
                    {
                        id: 9,
                        name: 'Yamaha Bolt R-Spec',
                        description: 'A stripped-down, bobber-style cruiser with a torquey V-twin engine, the Bolt R-Spec delivers raw, minimalist style and a laid-back ride, perfect for city cruising and custom builds.',
                        price: 29.99,
                        image: 'BoltR.jpg'
                    }
                ]

            const ListItems = products.map(product => (
                <ProductCard key={product.id} product={product} />
            ));

    return (
        <div className="product-list">
            {ListItems}
        </div>
    );
}