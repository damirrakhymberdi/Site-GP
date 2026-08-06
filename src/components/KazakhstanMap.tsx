import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import countries from 'world-atlas/countries-110m.json';
import { ContentItem } from '../types/cms';

const geoUrl = countries as unknown as object;

export function KazakhstanMap({
  cities,
  projects,
  selectedCity,
  onSelectCity,
}: {
  cities: ContentItem[];
  projects: ContentItem[];
  selectedCity: string | null;
  onSelectCity: (city: string | null) => void;
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-100 bg-gp-sky/20 shadow-sm">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ center: [67, 48], scale: 1300 }}
        width={800}
        height={420}
        className="h-[320px] w-full md:h-[420px]"
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies
              .filter((geo) => geo.properties.name === 'Kazakhstan')
              .map((geo) => <Geography key={geo.rsmKey} geography={geo} fill="#eaf5ff" stroke="#0f5fbb" strokeWidth={0.7} />)
          }
        </Geographies>
        {cities.map((city) => {
          const lat = Number(city.attributes?.lat);
          const lng = Number(city.attributes?.lng);
          if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            return null;
          }
          const projectCount = projects.filter((project) => project.city === city.title).length;
          const isSelected = selectedCity === city.title;

          return (
            <Marker
              key={city.id}
              coordinates={[lng, lat]}
              onClick={() => onSelectCity(isSelected ? null : city.title)}
              className="cursor-pointer"
            >
              <circle r={isSelected ? 9 : 6} fill={isSelected ? '#0f5fbb' : '#16a163'} stroke="#fff" strokeWidth={2} />
              <text textAnchor="middle" y={-14} className="text-[11px] font-semibold" fill="#082a52">
                {city.title}
                {projectCount ? ` (${projectCount})` : ''}
              </text>
            </Marker>
          );
        })}
      </ComposableMap>
    </div>
  );
}
