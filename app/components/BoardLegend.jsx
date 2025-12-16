'use client';

import { Card } from 'react-bootstrap';

export default function BoardLegend() {
  return (
    <Card className="mb-3">
      <Card.Body>
        <Card.Title className="h6">Legenda bonusów:</Card.Title>
        <div className="d-flex flex-wrap gap-3 small">
          <div>
            <span className="badge" style={{ backgroundColor: '#ff6b6b' }}>TW</span>
            {' '}Potrójne słowo
          </div>
          <div>
            <span className="badge" style={{ backgroundColor: '#ffa07a' }}>DW</span>
            {' '}Podwójne słowo
          </div>
          <div>
            <span className="badge" style={{ backgroundColor: '#4ecdc4' }}>TL</span>
            {' '}Potrójna litera
          </div>
          <div>
            <span className="badge" style={{ backgroundColor: '#95e1d3' }}>DL</span>
            {' '}Podwójna litera
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
