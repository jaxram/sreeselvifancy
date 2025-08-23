"use client";

export default function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-darkblue text-center py-6">
        About
      </h2>

      {/* Intro */}
      <p className="text-base sm:text-lg text-black leading-relaxed text-center md:text-left mb-10">
        At <span className="font-semibold text-darkblue">Sree Selvi Fancy</span>, 
        we bring you a wide collection of trendy, stylish, and affordable fancy items 
        to brighten up every occasion. From daily essentials to festive delights, 
        our store is your one-stop destination for creativity and elegance.<br/>
        Started with the remembrance of <b>Ms.Chellammal</b> to serve people...
      </p>

      {/* Motto + Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Motto */}
        <div className="p-6 rounded-xl shadow-md shadow-[#ff69b4]/40 bg-darkblue">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 text-center md:text-left">
            ✨ Our Motto
          </h3>
          <p className="text-sm sm:text-base text-white leading-relaxed text-center md:text-left">
            “To spread happiness and style with every product we offer – 
            making everyday moments a little more special at affordable price.”
          </p>
        </div>

        {/* Scope */}
        <div className="p-6 rounded-xl shadow-md shadow-[#ff69b4]/40 bg-darkblue">
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3 text-center md:text-left">
            🌟 Our Scope
          </h3>
          <p className="text-sm sm:text-base text-white leading-relaxed text-center md:text-left">
            We specialize in providing high-quality fancy products including 
            accessories, decorative items, gift collections, and festive essentials. 
            Our vision is to serve families in <b>Kovilpatti</b> and beyond with 
            unique, affordable, and memorable items that bring joy to every occasion.
          </p>
        </div>
      </div>
    </section>
  );
}
