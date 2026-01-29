import { useState } from 'react';
import Layout from '../../layout/Layout';
import { User, Mail, Lock, Camera, Save, Globe } from 'lucide-react';

const ProfileSettings = () => {
  // Bu məlumatlar normalda backend-dən gələcək
  const [user, setUser] = useState({
    fullName: 'Jane Doe',
    email: 'jane@senior.az',
    avatar: 'https://ui-avatars.com/api/?name=Jane+Doe'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Məlumatlar yadda saxlanıldı (Backend qoşulanda ötürüləcək)");
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto pb-20">
        <header className="mb-10">
          <h1 className="text-3xl font-black text-slate-900 italic tracking-tight">Profil Tənzimləmələri</h1>
          <p className="text-slate-500 font-medium italic">Hesab məlumatlarınızı buradan yeniləyin.</p>
        </header>

        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
          <form onSubmit={handleUpdate}>
            {/* Üst hissə - Avatar */}
            <div className="bg-slate-50 p-10 flex flex-col items-center border-b border-slate-100">
              <div className="relative">
                <img 
                  src={user.avatar} 
                  className="w-32 h-32 rounded-[40px] object-cover border-4 border-white shadow-xl" 
                  alt="Profile" 
                />
                <label className="absolute -bottom-2 -right-2 bg-slate-900 text-white p-3 rounded-2xl cursor-pointer hover:bg-blue-600 transition-all shadow-lg">
                  <Camera size={20} />
                  <input type="file" className="hidden" accept="image/*" />
                </label>
              </div>
              <p className="mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Profil Şəkli</p>
            </div>

            {/* Giriş Sahələri */}
            <div className="p-10 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest flex items-center gap-2">
                    <User size={12} /> Tam Adınız
                  </label>
                  <input 
                    type="text" 
                    defaultValue={user.fullName}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-4 focus:ring-blue-50 font-bold text-slate-700"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest flex items-center gap-2">
                    <Mail size={12} /> Email Ünvanı
                  </label>
                  <input 
                    type="email" 
                    defaultValue={user.email}
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-4 focus:ring-blue-50 font-bold text-slate-700"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest flex items-center gap-2">
                  <Globe size={12} /> Avatar URL (İnternetdən link)
                </label>
                <input 
                  type="text" 
                  placeholder="https://example.com/image.jpg"
                  className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-4 focus:ring-blue-50 font-mono text-xs"
                  onChange={(e) => setUser({...user, avatar: e.target.value})}
                />
              </div>

              <div className="pt-4 border-t border-slate-50 space-y-6">
                <h3 className="text-sm font-black text-slate-800 italic uppercase tracking-wider flex items-center gap-2">
                  <Lock size={16} className="text-blue-600" /> Şifrəni Dəyiş
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    type="password" 
                    placeholder="Yeni şifrə" 
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-4 focus:ring-blue-50 text-sm"
                  />
                  <input 
                    type="password" 
                    placeholder="Şifrənin təkrarı" 
                    className="w-full p-4 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:ring-4 focus:ring-blue-50 text-sm"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-slate-900 text-white font-black py-5 rounded-[24px] shadow-xl shadow-slate-100 hover:bg-blue-600 transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
              >
                Yadda Saxla <Save size={20} className="group-hover:translate-y-[-2px] transition-transform" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default ProfileSettings;