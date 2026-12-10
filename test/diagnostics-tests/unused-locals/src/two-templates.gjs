// Each template's generated code is scanned on its own span.
export const First = <template>
  {{! @glint-expect-error: nothing errors here }}
  <div></div>
</template>;

export const Second = <template>
  <div class="a"></div>
  {{! @glint-expect-error: nothing errors here }}
  <span></span>
</template>;
