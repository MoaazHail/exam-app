import React from 'react';
import '../.././style.css';

export default function Loading() {
  return (
    <div className=" flex justify-center items-center min-h-screen">
      <div className="loadingspinner *:bg-blue-800">
        <div id="square1"></div>
        <div id="square2"></div>
        <div id="square3"></div>
        <div id="square4"></div>
        <div id="square5"></div>
      </div>
    </div>
  );
}
