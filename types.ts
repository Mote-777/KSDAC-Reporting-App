import React from 'react';

export enum FieldType {
  TEXT = 'text',
  NUMBER = 'number',
  TEXTAREA = 'textarea',
  PHOTOS = 'photos',
  DATE = 'date',
  SUBHEADER = 'subheader',
}

export interface Photo {
  id: string;
  name: string;
  dataUrl: string;
}

export interface Field {
  id:string;
  label: string;
  type: FieldType;
  value: string | number | Photo[];
  placeholder?: string;
  notes?: string;
  isTable?: boolean;
  columns?: string[];
}

export interface Section {
  id: string;
  title: string;
  fields: Field[];
  isTable?: boolean;
  columns?: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  sections: Section[];
}

export interface Slide {
  id: string;
  title: string;
  data: Section;
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
}

export interface ChartData {
  chartType: 'pie' | 'bar' | 'line' | 'doughnut';
  labels: string[];
  datasets: ChartDataset[];
  title: string;
  fontColor?: string;
  legendPosition?: 'top' | 'bottom' | 'left' | 'right';
  showDataLabels?: boolean;
  legendFontSize?: number;
}

export interface RecentReport {
  id: string;
  name: string;
  timestamp: number;
}

export interface TextBox {
  id: string;
  text: string;
  x: number; // percentage
  y: number; // percentage
  width: number; // percentage
  style: React.CSSProperties;
}

export interface SlideStyle {
  background?: {
    color?: string;
    pattern?: string;
    imageUrl?: string;
  };
  titleStyle?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
  layout?: 'default' | 'full-width-table' | 'split-view-table' | 'background-only';
  tableData?: {
    headers: string[];
    rows: string[][];
  };
  showDataOverlay?: boolean;
  isTextEditingMode?: boolean;
  textBoxes?: TextBox[];
}

export interface PdfPreviewState {
  activeTheme: any;
  activeFrameId: string;
  frameThickness: number;
}