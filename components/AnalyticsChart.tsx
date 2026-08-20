import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface DataPoint {
  value: number;
  label: string;
}

const AnalyticsChart = () => {
  const data: DataPoint[] = [
    { value: 45, label: '15' },
    { value: 78, label: '16' },
    { value: 65, label: '17' },
    { value: 89, label: '18' },
    { value: 52, label: '19' },
    { value: 71, label: '20' },
    { value: 94, label: '21' },
  ];

  const maxValue = 100;
  const chartHeight = 160;
  const chartWidth = screenWidth - 80;
  const barWidth = chartWidth / data.length * 0.6;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Analytics</Text>
        <View style={styles.dropdown}>
          <Text style={styles.dropdownText}>10 Days</Text>
        </View>
      </View>
      
      {/* Chart */}
      <View style={styles.chartArea}>
        {/* Y-axis */}
        <View style={styles.yAxis}>
          <Text style={styles.yAxisLabel}>100</Text>
          <Text style={styles.yAxisLabel}>75</Text>
          <Text style={styles.yAxisLabel}>50</Text>
          <Text style={styles.yAxisLabel}>25</Text>
          <Text style={styles.yAxisLabel}>0</Text>
        </View>
        
        {/* Chart content */}
        <View style={styles.chartContent}>
          {/* Bars */}
          <View style={styles.barsContainer}>
            {data.map((item, index) => (
              <View key={index} style={styles.barColumn}>
                <View 
                  style={[
                    styles.bar,
                    {
                      height: (item.value / maxValue) * chartHeight,
                      width: barWidth,
                      backgroundColor: '#D2FF1F',
                      opacity: index === 2 ? 1 : 0.4,
                    }
                  ]}
                />
              </View>
            ))}
          </View>
          
          {/* X-axis labels */}
          <View style={styles.xAxis}>
            {data.map((item, index) => (
              <Text key={index} style={styles.xAxisLabel}>
                {item.label}
              </Text>
            ))}
          </View>
        </View>
      </View>
      
      {/* Tooltip */}
      <View style={styles.tooltip}>
        <Text style={styles.tooltipValue}>65 Views</Text>
        <Text style={styles.tooltipDate}>12 Jan, 2024</Text>
        <Text style={styles.tooltipChange}>+55%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: 'Oddval-Semibold',
  },
  dropdown: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#444',
  },
  dropdownText: {
    fontSize: 12,
    color: '#CCCCCC',
  },
  chartArea: {
    flexDirection: 'row',
    height: 200,
    marginBottom: 16,
  },
  yAxis: {
    width: 40,
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 40,
  },
  yAxisLabel: {
    fontSize: 10,
    color: '#888888',
    textAlign: 'right',
    lineHeight: 30,
  },
  chartContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 160,
    paddingBottom: 40,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    borderRadius: 2,
  },
  xAxis: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 10,
  },
  xAxisLabel: {
    flex: 1,
    fontSize: 10,
    color: '#888888',
    textAlign: 'center',
  },
  tooltip: {
    backgroundColor: '#1A1A1A',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#D2FF1F',
  },
  tooltipValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  tooltipDate: {
    fontSize: 12,
    color: '#888888',
    marginBottom: 2,
  },
  tooltipChange: {
    fontSize: 12,
    color: '#D2FF1F',
    fontWeight: '500',
  },
});

export default AnalyticsChart;
