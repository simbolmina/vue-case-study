<script setup lang="ts">
import { computed } from 'vue';
import { Chart } from 'highcharts-vue';
import type { SupportRequest } from '@/types';

const props = defineProps<{
  requests: SupportRequest[];
}>();

const chartOptions = computed(() => {
  const statusCounts = props.requests.reduce((acc, req) => {
    acc[req.status] = (acc[req.status] || 0) + 1;
    return acc;
    }, {} as Record<string, number>);

    console.log(statusCounts);

  return {
    chart: {
      type: 'column'
    },
    title: {
      text: 'Requests by Status'
    },
    xAxis: {
      categories: Object.keys(statusCounts),
      labels: {
        style: {
          fontSize: '12px'
        }
      }
    },
    yAxis: {
      title: {
        text: 'Number of Requests'
      },
      allowDecimals: false,
      labels: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        formatter: function(this: any): string {
          return String(this.value);
        }
      }
    },
    tooltip: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      formatter: function(this: any): string {
        return '<b>' + this.x + '</b><br/>' +
               'Requests: ' + this.y;
      }
    },
    series: [{
      type: 'column' as const,
      name: 'Requests',
      data: Object.values(statusCounts),
      colorByPoint: true
    }],
    legend: {
      enabled: false
    },
    credits: {
      enabled: false
    },
    lang: {
      decimalPoint: '.',
      thousandsSep: ','
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any;
});
</script>

<template>
  <div class="chart-container">
    <Chart :options="chartOptions" />
  </div>
</template>

<style scoped>
.chart-container {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
</style>
