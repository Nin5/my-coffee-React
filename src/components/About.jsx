function About() {
  return (
    <section className="py-14 bg-amber-50">
      <div className="max-w-3xl mx-auto text-center px-6">

        <h2 className="text-3xl font-serif font-bold text-brown-700 tracking-wide drop-shadow mb-8">
          เกี่ยวกับร้านของเรา
        </h2>

        <div className="bg-white shadow-lg rounded-2xl p-8 border border-amber-200">
          <p className="text-gray-700 text-lg leading-relaxed">
            ร้าน <span className="font-semibold text-brown-700">Coffee Shop</span> 
            ให้บริการกาแฟสดคุณภาพดี คั่วใหม่ หอมละมุน รสชาติกลงกล่อม
            พร้อมบรรยากาศอบอุ่นและเป็นกันเอง เหมาะสำหรับนั่งพักผ่อน 
            พบปะเพื่อน หรือทำงานสบาย ๆ ตลอดวัน
          </p>

          <p className="mt-4 text-gray-600 italic">
            “ทุกแก้วเราชงด้วยความใส่ใจ”
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
