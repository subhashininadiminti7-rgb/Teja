export default function About() {
  const objectives = [
    { title: "Social Service", desc: "సమాజ సేవ ద్వారా విద్యార్థులలో సేవా భావాన్ని పెంపొందించడం." },
    { title: "Leadership", desc: "నాయకత్వ లక్షణాలను మరియు ప్రజాస్వామ్య దృక్పథాన్ని అలవర్చడం." },
    { title: "National Integration", desc: "కుల, మత వివక్షత లేకుండా జాతీయ సమగ్రతను చాటడం." },
    { title: "Personality Development", desc: "క్రమశిక్షణ మరియు సామాజిక బాధ్యతతో వ్యక్తిత్వ వికాసం." },
  ];

  return (
    <section id="about" className="py-20 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Title Section */}
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">About NSS</h2>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
            NOT ME BUT <span className="text-pink-500 underline decoration-blue-500">YOU</span>
          </h3>
          <p className="max-w-3xl mx-auto text-gray-600 text-lg leading-relaxed">
            నేషనల్ సర్వీస్ స్కీమ్ (NSS) అనేది భారత ప్రభుత్వ యువజన వ్యవహారాలు మరియు క్రీడల మంత్రిత్వ శాఖ ఆధ్వర్యంలో నడుస్తున్న ఒక పబ్లిక్ సర్వీస్ ప్రోగ్రామ్. 
            విద్యార్థుల వ్యక్తిత్వాన్ని సమాజ సేవ ద్వారా అభివృద్ధి చేయడమే దీని ప్రధాన లక్ష్యం.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-pink-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
            <img 
              src="https://images.unsplash.com/photo-1559027615-cd26735e5f52?q=80&w=2070&auto=format&fit=crop" 
              alt="NSS Volunteer Activity" 
              className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover"
            />
          </div>

          <div className="space-y-6">
            <h4 className="text-2xl font-bold text-gray-800">మా ధ్యేయం మరియు లక్ష్యం</h4>
            <p className="text-gray-600 leading-relaxed">
              1969లో మహాత్మా గాంధీ శతజయంతి సందర్భంగా ప్రారంభించబడిన NSS, నేడు లక్షలాది మంది విద్యార్థులను సామాజిక స్పృహ కలిగిన పౌరులుగా తీర్చిదిద్దుతోంది. 
              విద్యార్థులు తమ విద్యాభ్యాసంతో పాటు సమాజంలోని సమస్యలను అర్థం చేసుకుని, వాటి పరిష్కారంలో భాగస్వాములు కావడమే దీని ఉద్దేశ్యం.
            </p>
            <div className="flex gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border-l-4 border-blue-600">
                <span className="block text-2xl font-bold text-blue-600">50+</span>
                <span className="text-sm text-gray-500">Events Conducted</span>
              </div>
              <div className="bg-pink-50 p-4 rounded-xl border-l-4 border-pink-500">
                <span className="block text-2xl font-bold text-pink-500">500+</span>
                <span className="text-sm text-gray-500">Volunteers Joined</span>
              </div>
            </div>
          </div>
        </div>

        {/* Objectives Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {objectives.map((obj, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center mb-6 font-bold group-hover:scale-110 transition-transform">
                {index + 1}
              </div>
              <h5 className="text-xl font-bold text-gray-900 mb-3">{obj.title}</h5>
              <p className="text-gray-500 text-sm leading-relaxed">{obj.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}