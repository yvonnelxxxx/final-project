import type { UnsplashPhoto } from "../../type";

interface Props {
    photos: UnsplashPhoto[];
    selectedImage: UnsplashPhoto | null;
    onSelect: (photo: UnsplashPhoto) => void;
}

export default function BackgroundGrid({
                                           photos,
                                           selectedImage,
                                           onSelect,
                                       }: Props) {
    return (
        <div className="photo-grid">
            {photos.map((photo) => (
                <button
                    key={photo.id}
                    className={`photo-card ${
                        selectedImage?.id === photo.id ? "selected" : ""
                    }`}
                    onClick={() => onSelect(photo)}
                >
                    <img
                        src={photo.thumbnail}
                        alt={photo.description ?? "Pomodoro background"}
                        loading="lazy"
                    />

                    {selectedImage?.id === photo.id && (
                        <span className="selected-check">✓</span>
                    )}
                </button>
            ))}
        </div>
    );
}
