// Pexels photos & videos (free under the Pexels License – https://www.pexels.com/license/).
// `npm run media` downloads everything into /public/images and /public/videos so the
// live site never depends on hot-linked files. Components fall back to the Pexels CDN.

const px = (id, file) => `https://images.pexels.com/photos/${id}/${file || `pexels-photo-${id}.jpeg`}?auto=compress&cs=tinysrgb`;

export const images = {
  hero: { id: 20821680, src: px(20821680), page: 'https://www.pexels.com/photo/container-ship-on-sea-20821680/', alt: 'Aerial view of a container ship sailing across a calm sea' },
  ocean: { id: 12530458, src: px(12530458), page: 'https://www.pexels.com/photo/12530458/', alt: 'Fully loaded container ship seen from directly above' },
  port: { id: 3057960, src: px(3057960), page: 'https://www.pexels.com/photo/3057960/', alt: 'Container port with stacked containers and cranes at sunset' },
  portAerial: { id: 17737857, src: px(17737857, 'pexels-photo-17737857/free-photo-of-cargo-containers-in-a-commercial-dock.jpeg'), page: 'https://www.pexels.com/photo/17737857/', alt: 'Aerial view of stacked cargo containers and cranes at a dock' },
  portSunset: { id: 799091, src: px(799091), page: 'https://www.pexels.com/photo/799091/', alt: 'Cargo ships and gantry cranes at a container terminal' },
  ships: { id: 4103156, src: px(4103156), page: 'https://www.pexels.com/photo/aerial-view-of-cargo-container-ships-4103156/', alt: 'Aerial view of cargo container ships at sea' },
  containers: { id: 11825324, src: px(11825324), page: 'https://www.pexels.com/photo/shipping-containers-in-port-on-sunset-11825324/', alt: 'Colourful shipping containers on a vessel' },
  customs: { id: 4884644, src: px(4884644), page: 'https://www.pexels.com/photo/4884644/', alt: 'Top-down view of a cargo ship docked at a container port' },
  air: { id: 33824584, src: px(33824584), page: 'https://www.pexels.com/photo/aircraft-cargo-loading-at-airport-in-black-and-white-33824584/', alt: 'Ground crew loading air cargo onto an aircraft' },
  airAlt: { id: 33824584, src: px(33824584), page: 'https://www.pexels.com/photo/aircraft-cargo-loading-at-airport-in-black-and-white-33824584/', alt: 'Air cargo being loaded onto an aircraft' },
  road: { id: 34902065, src: px(34902065), page: 'https://www.pexels.com/photo/semi-truck-on-scenic-highway-with-mountains-34902065/', alt: 'Cargo truck on a highway with mountains behind' },
  roadAlt: { id: 2199293, src: px(2199293), page: 'https://www.pexels.com/photo/2199293/', alt: 'Semi-trailer trucks on a highway' },
  warehouse: { id: 4483610, src: px(4483610), page: 'https://www.pexels.com/photo/4483610/', alt: 'Modern logistics warehouse with stocked shelves' },
  warehouseAlt: { id: 4483608, src: px(4483608), page: 'https://www.pexels.com/photo/4483608/', alt: 'Organised warehouse racks and pallets' },
  dock: { id: 2006165, src: px(2006165), page: 'https://www.pexels.com/photo/2006165/', alt: 'Aerial view of an industrial dock with vessels and cranes' },
  team: { id: 4483862, src: px(4483862), page: 'https://www.pexels.com/photo/4483862/', alt: 'Warehouse team handling boxes on organised shelves' },
};

// Videos: page = Pexels page, src = Pexels download link (redirects to the file).
const pv = (id) => `https://www.pexels.com/download/video/${id}/`;
export const videos = {
  hero: { id: 2943126, src: pv(2943126), poster: 'hero', page: 'https://www.pexels.com/video/aerial-footage-of-a-cargo-ship-at-sea-loaded-with-containers-2943126/', label: 'Aerial footage of a container ship at sea' },
  port: { id: 3840442, src: pv(3840442), poster: 'portAerial', page: 'https://www.pexels.com/video/cargo-container-ships-in-port-3840442/', label: 'Aerial footage of cargo ships in a busy port' },
  cranes: { id: 2226482, src: pv(2226482), poster: 'portAerial', page: 'https://www.pexels.com/video/transport-of-containers-in-a-harbor-2226482/', label: 'Cranes and containers at a port terminal' },
  loading: { id: 2231802, src: pv(2231802), poster: 'containers', page: 'https://www.pexels.com/video/containers-2231802/', label: 'Container loading at a busy port' },
  air: { id: 5696874, src: pv(5696874), poster: 'air', page: 'https://www.pexels.com/video/people-unloading-the-cargo-on-the-airplane-5696874/', label: 'Crew handling cargo at an aircraft' },
  takeoff: { id: 37723633, src: pv(37723633), poster: 'airAlt', page: 'https://www.pexels.com/video/cargo-jet-taking-off-from-busy-airport-37723633/', label: 'Cargo jet taking off' },
  road: { id: 18749847, src: pv(18749847), poster: 'road', page: 'https://www.pexels.com/video/semi-truck-climbing-a-mountain-on-west-coast-in-oregon-18749847/', label: 'Aerial footage of trucks on a highway' },
  customs: { id: 6595364, src: pv(6595364), poster: 'customs', page: 'https://www.pexels.com/video/aerial-view-of-container-vans-and-trucks-in-the-port-6595364/', label: 'Container trucks moving through a port' },
  warehouse: { id: 4477603, src: pv(4477603), poster: 'warehouse', page: 'https://www.pexels.com/video/a-man-operating-a-forklift-4477603/', label: 'Forklift operator in a warehouse' },
  warehouseAerial: { id: 20654633, src: pv(20654633), poster: 'warehouseAlt', page: 'https://www.pexels.com/video/an-aerial-view-of-a-large-warehouse-with-trucks-20654633/', label: 'Aerial view of a warehouse with trucks' },
};
