import React from "react";

interface TrackCardProps {
  track: any;
}

export default function TrackCard(props: TrackCardProps) {
  return (
    <div className="card card-compact bg-primary w-full shadow-xl h-full">
      <figure className="h-full">
        <img
          className="h-full rounded-lg object-cover"
          src={props.track.imgUrl}
          alt={`${props.track.name} - image`}
        />
      </figure>
      <div className="card-body text-primary-content">
        <h2 className="card-title">{props.track.name}</h2>
        <div className="text-">
          <p>
            <strong>Duration: </strong>
            {props.track.duration}
          </p>
          <p>
            <strong>Artist{props.track.artists.length > 1 ? "s" : ""}: </strong>
            {props.track.artists}
          </p>
        </div>
      </div>
    </div>
  );
}
