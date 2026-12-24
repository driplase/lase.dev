<script setup>
// since the spreadsheet url no longer works, i'm leaving this 404
// i kinda want to keep the code even though i'm not even gonna use it
throw createError({ 
  statusCode: 404, 
  statusMessage: `Page Not Found: ${route.path}`, 
})

async function getCsvFromSpreadSheet(url) {
  const prefix = /^\/\*O_o\*\/\ngoogle\.visualization\.Query\.setResponse\(/;
  const suffix = /\);$/;
  
  const res = await fetch(url);
  const rawData = await res.text();
  const jsonData = rawData.replace(prefix, '').replace(suffix, '')
  const rawJson = JSON.parse(jsonData);
  const data = rawJson.table.rows.map(i=>i.c.map(k=>k.v))

  return data
}

const profile = await getCsvFromSpreadSheet("https://docs.google.com/spreadsheets/d/1D99uRWiIvtncSVIWbYG-Ky8p81lywyCiUgZizXJznvU/gviz/tq?tqx=out:json&sheet=プロフ")


</script>
<template>
  <HeadTemplate title="/test/ram/aboutSpreadSheet" />
    
  <table>
    <tr v-for="column in profile">
      <td v-for="row in column" v-html="row">
      </td>
    </tr>
  </table>
  
</template>