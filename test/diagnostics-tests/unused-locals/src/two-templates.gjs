// The same check in a `.gjs` file, with and without a read binding before it.
export const First = <template>
  {{! @glint-expect-error: nothing errors here }}
  <div></div>
</template>;

export const Second = <template>
  <div class="a"></div>
  {{! @glint-expect-error: nothing errors here }}
  <span></span>
</template>;
