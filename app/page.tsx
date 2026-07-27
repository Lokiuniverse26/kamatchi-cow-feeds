import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">

          <Image
            src="/logo.png"
            alt="Kamatchi Cow Feeds Logo"
            width={60}
            height={60}
            className="rounded-full"
          />

          <div className="ml-4">
            <h2 className="text-xl font-bold text-green-700">
              Kamatchi Cow Feeds
            </h2>

            <p className="text-sm text-gray-500">
              Quality Cattle Feed
            </p>
          </div>

        </div>

      </nav>


      {/* Hero Section */}
      <section
        id="home"
        className="bg-green-700 text-white min-h-[650px] flex items-center"
      >

        <div className="max-w-7xl mx-auto px-6 text-center w-full">


          <Image
            src="/logo.png"
            alt="Kamatchi Cow Feeds Logo"
            width={140}
            height={140}
            className="mx-auto mb-8"
            priority
          />


          <h1 className="text-4xl md:text-5xl font-extrabold mb-5">
            காமாட்சி மாட்டு தீவனம்
          </h1>


          <p className="text-lg md:text-xl mb-8">
            தரமான மாட்டு தீவனங்கள் • நியாயமான விலை • நம்பகமான சேவை
          </p>


          <div className="flex flex-col md:flex-row justify-center gap-5">


            <a
              href="https://wa.me/919790176932"
              target="_blank"
              className="bg-white text-green-700 px-10 py-4 rounded-xl font-bold text-lg shadow"
            >
              💬 WhatsApp-ல் ஆர்டர் செய்ய
            </a>


            <a
              href="tel:9790176932"
              className="border-2 border-white px-10 py-4 rounded-xl font-bold text-lg"
            >
              📞 இப்போது அழைக்க
            </a>


          </div>


        </div>

      </section>
            {/* About Section */}

      <section
        id="about"
        className="py-16"
      >

        <div className="max-w-6xl mx-auto px-6 text-center">


          <h2 className="text-4xl font-bold text-green-700 mb-6">
            எங்களை பற்றி
          </h2>


          <p className="text-lg leading-8 text-gray-700">
            காமாட்சி மாட்டு தீவனம் என்பது தரமான மாட்டு தீவனங்களை
            நியாயமான விலையில் வழங்கும் நம்பகமான கடையாகும்.
            வாடிக்கையாளர் திருப்தியே எங்கள் முதல் முன்னுரிமை.
          </p>


        </div>

      </section>



      {/* Why Choose Us */}

      <section className="bg-gray-100 py-16">

        <div className="max-w-6xl mx-auto px-6">


          <h2 className="text-4xl text-center font-bold text-green-700 mb-12">
            ஏன் எங்களை தேர்வு செய்ய வேண்டும்?
          </h2>


          <div className="grid md:grid-cols-4 gap-6">


            <div className="bg-white rounded-2xl shadow p-6 text-center">
              🌾
              <h3 className="font-bold mt-4 text-xl">
                தரமான தீவனம்
              </h3>
            </div>


            <div className="bg-white rounded-2xl shadow p-6 text-center">
              🐄
              <h3 className="font-bold mt-4 text-xl">
                ஆரோக்கியமான கால்நடைகள்
              </h3>
            </div>


            <div className="bg-white rounded-2xl shadow p-6 text-center">
              💰
              <h3 className="font-bold mt-4 text-xl">
                நியாயமான விலை
              </h3>
            </div>


            <div className="bg-white rounded-2xl shadow p-6 text-center">
              🤝
              <h3 className="font-bold mt-4 text-xl">
                நம்பகமான சேவை
              </h3>
            </div>


          </div>


        </div>

      </section>
            {/* Contact Section */}

      <section
        id="contact"
        className="py-16"
      >

        <div className="max-w-6xl mx-auto px-6 text-center">


          <h2 className="text-4xl font-bold text-green-700 mb-8">
            தொடர்புக்கு
          </h2>


          <p className="text-lg leading-8">
            📍 ஸ்ரீ செல்லியம்மன் கோவில் சாலை,<br />
            பூமிசமுத்திரம்,<br />
            கம்பைநல்லூர்,<br />
            தர்மபுரி - 635202
          </p>


          <p className="text-xl mt-5 font-bold">
            📞 9790176932
          </p>


          <p className="text-xl mt-3">
            🕕 தினமும் காலை 6:00 முதல் இரவு 8:00 வரை
          </p>


        </div>

      </section>



      {/* Floating Contact Buttons */}

      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">


        <a
          href="https://wa.me/919790176932"
          target="_blank"
          className="bg-green-500 text-white px-6 py-3 rounded-full shadow-lg font-bold"
        >
          💬 WhatsApp
        </a>


        <a
          href="tel:9790176932"
          className="bg-blue-600 text-white px-6 py-3 rounded-full shadow-lg font-bold"
        >
          📞 Call
        </a>


      </div>
            {/* Footer */}

      <footer className="bg-green-700 text-white py-6 text-center">

        <p>
          © {new Date().getFullYear()} Kamatchi Cow Feeds
        </p>

        <p className="text-sm mt-2">
          Quality Cattle Feed • Dharmapuri
        </p>

      </footer>


    </main>
  );
}