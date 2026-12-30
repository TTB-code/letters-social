import { useEffect, useRef } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const HCM = [106.7009, 10.7769]; // [longitude, latitude]

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: HCM,
      zoom: 11,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    const marker = new mapboxgl.Marker({ color: "#5b46c7" })
      .setLngLat(HCM)
      .addTo(map);
    markerRef.current = marker;

    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: "Tìm địa điểm...",
    });
    map.addControl(geocoder, "top-left");

    function handleGeocoderResult(event) {
      const [lng, lat] = event.result.center;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }
    geocoder.on("result", handleGeocoderResult);

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }
    map.on("click", selectPoint);

    return () => {
      map.off("click", selectPoint);
      geocoder.off("result", handleGeocoderResult);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return (
      <div className="map-missing-token" role="alert">
        <strong>Chưa cấu hình VITE_MAPBOX_TOKEN.</strong>
        <p>
          Tạo file <code>.env.local</code> ở thư mục gốc dự án (tham khảo{" "}
          <code>.env.example</code>) rồi thêm public token bắt đầu bằng{" "}
          <code>pk.</code> và khởi động lại <code>npm run dev</code>.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
