import { useLoaderData, useSearchParams } from "react-router-dom";

/* ================= LOADER ================= */
export async function regionLoader() {
  const res = await fetch("/data/indonesia_regions.json");
  const data = await res.json();

  return {
    provinces: data.provinces || [],
    regencies: data.regencies || [],
    districts: data.districts || [],
  };
}

/* ================= SELECT COMPONENT ================= */
function SelectWithIcon({
  label,
  name,
  value,
  onChange,
  disabled,
  children,
  leftIcon,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-[#64748B] mb-3">
        {label}
      </label>

      <div className="relative">
        {/* ICON KIRI */}
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          {leftIcon}
        </div>

        <select
          name={name}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className="w-full h-[52px] border border-[#CBD5E1]
          rounded-full pl-12 pr-10 bg-white text-sm
          appearance-none
          focus:outline-none focus:ring-2 focus:ring-[#3B82F6]
          disabled:bg-gray-100 disabled:text-gray-400"
        >
          {children}
        </select>

        {/* ICON PANAH KANAN */}
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ================= PAGE ================= */
export default function RegionPage() {
  const { provinces, regencies, districts } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province") || "";
  const regencyId = searchParams.get("regency") || "";
  const districtId = searchParams.get("district") || "";

  const selectedProvince = provinces.find(
    (p) => p.id === Number(provinceId)
  );

  const selectedRegency = regencies.find(
    (r) => r.id === Number(regencyId)
  );

  const selectedDistrict = districts.find(
    (d) => d.id === Number(districtId)
  );

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === Number(provinceId)
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === Number(regencyId)
  );

  function handleChange(e) {
    const { name, value } = e.target;
    const params = new URLSearchParams(searchParams);

    if (!value) {
      params.delete(name);
    } else {
      params.set(name, value);
    }

    if (name === "province") {
      params.delete("regency");
      params.delete("district");
    }

    if (name === "regency") {
      params.delete("district");
    }

    setSearchParams(params);
  }

  function handleReset() {
    setSearchParams({});
  }

  return (
    <div className="h-screen flex bg-[#F1F5F9] text-[#0F172A] font-sans overflow-hidden">
      
      {/* ================= SIDEBAR ================= */}
      <aside className="w-[400px] bg-white border-r border-[#E5E7EB] pl-24 pr-14 py-16">
        
        <div className="flex items-center gap-3 mb-14">
          <div className="w-10 h-10 rounded-full bg-[#E0F2FE] flex items-center justify-center text-lg">
            🌐
          </div>
          <h1 className="text-[18px] font-semibold">
            Frontend Assessment
          </h1>
        </div>

        <p className="text-[11px] tracking-[0.35em] text-[#94A3B8] mb-10 font-semibold">
          FILTER WILAYAH
        </p>

        <div className="space-y-[10px]">

          <SelectWithIcon
            label="PROVINSI"
            name="province"
            value={provinceId}
            onChange={handleChange}
            leftIcon={
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9-4 9 4-9 4-9-4z" />
              </svg>
            }
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </SelectWithIcon>

          <SelectWithIcon
            label="KOTA/KABUPATEN"
            name="regency"
            value={regencyId}
            onChange={handleChange}
            disabled={!provinceId}
            leftIcon={
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 21V7l9-4 9 4v14" />
              </svg>
            }
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {filteredRegencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </SelectWithIcon>

          <SelectWithIcon
            label="KECAMATAN"
            name="district"
            value={districtId}
            onChange={handleChange}
            disabled={!regencyId}
            leftIcon={
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0-1.657 1.343-3 3-3" />
              </svg>
            }
          >
            <option value="">Pilih Kecamatan</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </SelectWithIcon>

          <div className="pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="w-full h-[52px] border-2 border-[#2563EB]
              rounded-full px-4 bg-[#F1F5F9]
              text-sm font-semibold text-[#334155]"
            >
              RESET
            </button>
          </div>

        </div>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 flex flex-col overflow-y-auto">

        <div className="breadcrumb px-24 py-8 text-sm border-b border-[#E5E7EB] bg-[#F8FAFC]">
          <span className="text-[#94A3B8]">Indonesia</span>

          {selectedProvince && (
            <>
              <span className="text-[#94A3B8]"> › </span>
              <span className="text-[#94A3B8]">
                {selectedProvince.name}
              </span>
            </>
          )}

          {selectedRegency && (
            <>
              <span className="text-[#94A3B8]"> › </span>
              <span className="text-[#94A3B8]">
                {selectedRegency.name}
              </span>
            </>
          )}

          {selectedDistrict && (
            <>
              <span className="text-[#94A3B8]"> › </span>
              <span className="text-[#2563EB] font-medium">
                {selectedDistrict.name}
              </span>
            </>
          )}
        </div>

        <div className="flex-1 flex items-center justify-center py-12">
          <div className="space-y-10 text-center w-full max-w-4xl">

            <div className="bg-white rounded-2xl px-12 py-10 shadow-sm">
              <div className="text-[10px] tracking-[0.35em] text-[#3B82F6] mb-4 font-semibold">
                PROVINSI
              </div>
              <h2 className="text-[64px] font-bold leading-tight">
                {selectedProvince?.name}
              </h2>
            </div>

            <div className="text-[#CBD5E1] text-2xl">↓</div>

            <div className="bg-white rounded-2xl px-12 py-10 shadow-sm">
              <div className="text-[10px] tracking-[0.35em] text-[#3B82F6] mb-4 font-semibold">
                KOTA / KABUPATEN
              </div>
              <h2 className="text-[56px] font-bold leading-tight">
                {selectedRegency?.name}
              </h2>
            </div>

            <div className="text-[#CBD5E1] text-2xl">↓</div>

            <div className="bg-white rounded-2xl px-12 py-10 shadow-sm">
              <div className="text-[10px] tracking-[0.35em] text-[#3B82F6] mb-4 font-semibold">
                KECAMATAN
              </div>
              <h2 className="text-[56px] font-bold leading-tight">
                {selectedDistrict?.name}
              </h2>
            </div>

          </div>
        </div>

      </main>
    </div>
  );
}